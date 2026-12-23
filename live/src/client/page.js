import {html,css} from 'lit'
import {AIUXElement} from '@servicenow/aiux/aiux-components-core'
import {i18n} from '@servicenow/aiux/aiux-services'
const config={"key": "runbook", "title": "Runbook Search", "goal": "Find a published procedure that explicitly covers the installed firmware.", "fields": ["Search phrase", "Firmware version"], "scope": "x_snc_wf_runbook", "help": "Enter words from a published article title and the exact firmware token in that title."}
const msg=s=>i18n.getMessage(s)
class LiveReview extends AIUXElement{
 static properties={items:{state:true},selection:{state:true},busy:{state:true},warning:{state:true}}
 static styles=css`
 :host{display:block;color:#15393c;background:#f3f6f6;min-height:100vh;font:16px/1.5 system-ui}
 *{box-sizing:border-box}header{background:#082f38;color:white;padding:28px 6%}small{color:#19755d;font-weight:650}header small{color:#94efd2;letter-spacing:1.5px}
 h1,h2,p{margin:6px 0 12px}h1{font-size:clamp(28px,3vw,42px);letter-spacing:-1px}h2{font-size:21px}
 main{max-width:1240px;width:90%;margin:auto;padding:26px 0;display:grid;grid-template-columns:1fr 1.2fr;gap:20px}
 section{border-radius:14px;background:white;padding:26px;border:1px solid #cfdfdf;min-width:0;overflow-wrap:anywhere}
 label{display:block;font-weight:600;margin:12px 0}input,textarea,button{font:inherit;padding:11px;border-radius:8px;border:1px solid #879b9c;max-width:100%}
 textarea,input{display:block;width:100%;margin-top:6px}button{cursor:pointer;background:white;color:#10483d;margin:4px}
 button.primary{background:#00664e;color:white}button:disabled{opacity:.6;cursor:wait}aside{grid-column:1/-1}
 [role=alert]{color:#872a20;padding:8px 6%;background:#fff1eb}li{margin-bottom:8px}
 @media(max-width:760px){main{grid-template-columns:1fr}}
 `
 constructor(){super();this.items=[];this.busy=false}
 firstUpdated(){this.send({action:'history'})}
 async send(body){
   if(this.busy)return
   this.busy=true;this.warning=''
   try{
    const response=await fetch('/api/'+config.scope+'/workflow/case',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json','X-UserToken':window.g_ck},body:JSON.stringify(body)})
    const packet=await response.json()
    const data=packet.result||packet
    if(!response.ok)throw Error(data.message||'Check your session and operator role.')
    if(body.action==='history'){this.items=data.items;this.selection=this.items[0]}
    else{this.selection=data;this.items=[data,...this.items.filter(x=>x.id!==data.id)].slice(0,20)}
   }catch(e){this.warning=e.message}
   finally{this.busy=false}
 }
 submit(e){e.preventDefault();this.send({action:'start',fields:Array.from(new FormData(e.target).values())})}
 render(){
  const item=this.selection
  return html`<header><small>SERVICENOW &nbsp; / &nbsp; ${msg('LIVE WORKSPACE')}</small><h1>${msg(config.title)}</h1><p>${msg(config.goal)}</p></header>
  ${this.warning?html`<div role="alert">${this.warning}</div>`:''}
  <main><section><small>${msg('01   SOURCE')}</small><h2>${msg('New assessment')}</h2>
  <form @submit=${this.submit}>${config.fields.map((f,i)=>html`<label>${msg(f)}${f.endsWith('JSON')?html`<textarea required name=${i} rows="5" maxlength="12000"></textarea>`:html`<input required name=${i} maxlength="120"> `}</label>`)}
  <p>${msg(config.help)}</p><button class="primary" ?disabled=${this.busy}>${msg('Run assessment')}</button></form></section>
  <section aria-live="polite"><small>${msg('02   DECISION')}</small>
  ${this.busy?html`<p>${msg('Loading records…')}</p>`:item?html`<h2>${item.result.outcome}</h2><b>${item.result.reference}</b> · ${item.created}
  <ul>${item.result.facts.map(f=>html`<li>${f}</li>`)}</ul><p>${item.result.next}</p>
  ${item.state==='Pending'?html`<label>${msg('Review note')}<textarea id="note" maxlength="1000"></textarea></label>
  ${['Acknowledged','Escalated'].map((s,i)=>html`<button class=${i?'':'primary'} @click=${()=>this.send({action:'review',id:item.id,state:s,reason:this.renderRoot.querySelector('#note').value})}>${i?msg('Escalate'):msg('Acknowledge')}</button>`)}`:html`<strong>${item.state}</strong><p>${item.reason}</p>`}`:html`<h2>${msg('Awaiting evidence')}</h2><p>${msg('Run an assessment to save its findings in ServiceNow. Your review records a disposition within this app.')}</p>`}
  </section><aside><h2>${msg('My recent decisions')}</h2>${this.items.map(r=>html`<button ?disabled=${this.busy} @click=${()=>this.send({action:'read',id:r.id})}>${r.result.reference} · ${r.state}</button>`)}</aside></main>`
 }
}
customElements.define('live-review',LiveReview)
