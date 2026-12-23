import { Acl, ApplicationMenu, Record, RestApi, Role, StringColumn, Table, UiPage } from '@servicenow/sdk/core'
import page from '../client/index.html'

const operator = Role({name:'x_snc_wf_runbook.operator',description:'Run Runbook Search and read your own decisions'})
const nav = ApplicationMenu({$id:Now.ID['nav'],title:'Runbook Search',roles:[operator],active:true})
UiPage({$id:Now.ID['ui'],endpoint:'x_snc_wf_runbook_live.do',direct:true,html:page})
Acl({$id:Now.ID['page'],type:'ui_page',name:'x_snc_wf_runbook_live',operation:'read',roles:[operator]})
Record({$id:Now.ID['open'],table:'sys_app_module',data:{
    application:nav,title:'Live workspace',link_type:'DIRECT',query:'x_snc_wf_runbook_live.do',roles:['x_snc_wf_runbook.operator'],active:true,order:10
}})
export const x_snc_wf_runbook_case = Table({
    name:'x_snc_wf_runbook_case',label:'Runbook Search decision',accessibleFrom:'package_private',
    allowWebServiceAccess:false,createAccessControls:false,
    schema:{
        subject:StringColumn({label:'Reference',maxLength:120,display:true}),
        evidence:StringColumn({label:'Decision evidence',maxLength:16000}),
        disposition:StringColumn({label:'Review state',maxLength:40}),
        rationale:StringColumn({label:'Reviewer rationale',maxLength:1000})
    }
})
Acl({$id:Now.ID['own'],type:'record',table:'x_snc_wf_runbook_case',operation:'read',roles:[operator],
    script:'answer = current.getValue("sys_created_by") === gs.getUserName();'})
Acl({$id:Now.ID['deny-create'],type:'record',table:'x_snc_wf_runbook_case',operation:'create',script:'answer = false;'})
Acl({$id:Now.ID['deny-write'],type:'record',table:'x_snc_wf_runbook_case',operation:'write',script:'answer = false;'})
Acl({$id:Now.ID['deny-delete'],type:'record',table:'x_snc_wf_runbook_case',operation:'delete',script:'answer = false;'})
const invoke=Acl({$id:Now.ID['invoke'],type:'REST_Endpoint',name:'x_snc_wf_runbook.invoke',operation:'execute',roles:[operator]})
RestApi({$id:Now.ID['api'],name:'Runbook Search operations',serviceId:'workflow',active:true,
    consumes:'application/json',produces:'application/json',routes:[
        {$id:Now.ID['operate'],name:'Submit and review',method:'POST',path:'/case',authentication:true,
            authorization:true,enforceAcl:[invoke],script:Now.include('../server/operate.js')}
    ]})
