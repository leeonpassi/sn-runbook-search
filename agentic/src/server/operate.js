(function(request,response){
 response.setHeader('Cache-Control','no-store');
 function fail(code,message){response.setStatus(code);response.setBody({message:message})}
 if(!gs.hasRole('x_snc_ai_runbook.operator'))return fail(403,'Operator role required');
 var data=request.body.data||{},owner=gs.getUserName(),row=new GlideRecord('x_snc_ai_runbook_case');
 function sources(){
 function display(r,f){return r.isValidField(f)?String(r.getDisplayValue(f)||'—').slice(0,150):'—'}
 function safe(r,f){return String(r.getValue(f)||'').replace(/<[^>]+>/g,' ').replace(/https?:\S+|\S+@\S+|\d{7,}/gi,'[removed]').replace(/\s+/g,' ').slice(0,160)}
 function ref(table,id){var g=new GlideRecordSecure(table);return id&&g.get(id)?g:null}
 var rows=[],g=new GlideRecordSecure('wm_task');
 g.addQuery('active',true);
 g.orderByDesc('sys_updated_on');g.setLimit(12);g.query();
 while(g.next()){
   var x={id:g.getUniqueValue(),label:display(g,'number'),when:display(g,'sys_updated_on'),status:display(g,'state'),facts:[]};
   function add(name,val){x.facts.push({name:name,value:String(val||'—')})}
   x.title=safe(g,'short_description');add('Priority',display(g,'priority'));add('Group',display(g,'assignment_group'));add('Equipment',display(g,'cmdb_ci'));add('Location recorded',g.getValue('location')?'Yes':'No');var articles=new GlideRecordSecure('kb_knowledge');
 articles.addQuery('workflow_state','published');articles.addQuery('active',true);
 var words=x.title.match(/[a-zA-Z]{5,}/g)||[];
 if(words.length){
  var term=articles.addQuery('short_description','CONTAINS',words[0]);
  if(words.length>1)term.addOrCondition('short_description','CONTAINS',words[1]);
  articles.setLimit(3);articles.query();
  while(articles.next())add(display(articles,'number'),safe(articles,'short_description'));
 }
 if(!x.facts.some(function(f){return f.name.indexOf('KB')===0}))add('Knowledge','No published title match');
   rows.push(x);
 }
 return rows;

 }
 if(data.action==='list')return response.setBody({items:sources()});
 if(data.action==='start'){
   var source=sources().filter(function(x){return x.id===data.id})[0];
   if(!source)return fail(404,'Refresh the worklist.');
   delete source.id;
   row.initialize();row.setValue('subject',source.label);row.setValue('evidence',JSON.stringify(source));row.setValue('disposition','Requested');
   var id=row.insert();
   if(!id)return fail(500,'Unable to create review');
   var result=new sn_aia.AiAgentRuntimeUtil().startAiAgentConversation({targetRecordId:id,targetTable:'x_snc_ai_runbook_case',usecaseId:'9164a3eb3c4b5116beecbdcd6aaf475b',conversationUser:gs.getUserID(),objective:'Inspect and brief the operator about review identifier '+id+'.'});
   if(!result||result.status==='error')return fail(503,'Agent could not start.');
   return response.setBody({id:id,status:result.status});
 }
 if(!/^[a-f0-9]{32}$/.test(data.id)||!row.get(data.id)||row.getValue('sys_created_by')!==owner)return fail(404,'Review unavailable');
 if(data.action==='accept'){
   if(row.getValue('disposition')!=='Ready')return fail(409,'Briefing unavailable');
   row.setValue('disposition','Accepted');row.update();
 }
 response.setBody({state:row.getValue('disposition'),briefing:row.getValue('rationale')||''});
})(request,response);
