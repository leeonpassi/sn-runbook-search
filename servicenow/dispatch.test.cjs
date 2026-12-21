const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const test = require('node:test')
const config = require('./now.config.json')
const folder = 'dist/app/update/'
const scripts = fs.readdirSync(folder).filter(f => f.startsWith('sys_script_'))
    .map(f => fs.readFileSync(folder + f, 'utf8'))
const rule = scripts.find(xml => xml.includes('<when>async_always</when>'))
const script = rule.match(/<script><!\[CDATA\[([\s\S]*?)\]\]><\/script>/)[1]
const id = '12345678901234567890123456789012'
const request = {
    x_lab_handoff: {incident_number:'INC123', symptom:'Printer offline'},
    x_lab_cab: {change_number:'CHG123', ci_key:'pos-api', build_ref:'r42', rollback:'restore'},
    x_lab_runbook: {firmware:'v2', question:'E17'},
}[config.scope]
const response = {
    x_lab_handoff: {draft:'Printer offline', provider:'local', requires_review:true},
    x_lab_cab: {pending:true, thread:id, impact:'payments', reasons:['critical']},
    x_lab_runbook: {answer:'Paper jam', citations:[{source:'KB001',revision:1,start:0,end:9,sha256:'abc'}]},
}[config.scope]

function simulate(enabled, code, body=response, stage='queued') {
    const row = { ...request, stage }
    let calls = 0
    const current = {getUniqueValue:()=>id, getValue:key=>row[key]}
    class GlideRecord {
        constructor(table) { assert.equal(table,config.scope+'_request') }
        get(key) {return key===id}
        getValue(key) {return row[key]}
        setValue(key,value) {row[key]=value}
        update() {}
    }
    class RESTMessageV2 {
        constructor(name,method) {
            calls++
            assert.equal(name,config.name)
            assert.equal(method,'submit')
        }
        setHttpTimeout() {}
        setRequestHeader(k,v) { if(k==='Idempotency-Key') assert.equal(v,id) }
        setRequestBody(text) {
            const expected={
                x_lab_handoff:{number:'INC123',short_description:'Printer offline',classification:'restricted'},
                x_lab_cab:{number:'CHG123',cmdb_ci:'pos-api',build:'r42',backout_plan:'restore'},
                x_lab_runbook:{version:'v2',question:'E17'}
            }
            assert.deepEqual(JSON.parse(text),expected[config.scope])
        }
        execute() {
            return {getHeader:()=> 'trace001',getStatusCode:()=>code,getBody:()=>JSON.stringify(body)}
        }
    }
    const gs = {getProperty:key=>key===config.scope+'.enabled'?String(enabled):'false'}
    vm.runInNewContext(script,{current, GlideRecord, gs, sn_ws:{RESTMessageV2}})
    return {row,calls}
}
test('disabled integration holds the record without a network call',()=>{
    const result=simulate(false,200)
    assert.equal(result.calls,0)
    assert.equal(result.row.stage,'held')
})
test('successful dispatch uses the expected mapping and records trace',()=>{
    const {row,calls}=simulate(true,200)
    assert.equal(calls,1)
    assert.equal(row.stage,'complete')
    assert.equal(row.trace_id,'trace001')
    assert.match(row.outcome,/Analyst review required|Reviewer required|Paper jam/)
})
test('failed and malformed responses require reconciliation',()=>{
    assert.equal(simulate(true,503).row.stage,'failed')
    assert.equal(simulate(true,200,{}).row.stage,'failed')
})
test('completed requests are not dispatched again',()=>{
    assert.equal(simulate(true,200,response,'complete').calls,0)
})
