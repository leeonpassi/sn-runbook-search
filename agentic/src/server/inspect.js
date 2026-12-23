(function(inputs){
 var row=new GlideRecord('x_snc_ai_runbook_case');
 if(!gs.hasRole('x_snc_ai_runbook.operator')||!/^[0-9a-f]{32}$/.test(inputs.review)||!row.get(inputs.review)||row.getValue('sys_created_by')!==gs.getUserName()||row.getValue('disposition')!=='Requested')return {error:'Unavailable'};
 var evidence=JSON.parse(row.getValue('evidence'));
 row.setValue('disposition','Inspected');
 if(!row.update())return {error:'Inspection failed'};
 return evidence;
})(inputs);
