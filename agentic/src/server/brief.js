(function(inputs){
 var row=new GlideRecord('x_snc_ai_runbook_case');
 var note=String(inputs.briefing||'').trim();
 if(!gs.hasRole('x_snc_ai_runbook.operator')||!/^[0-9a-f]{32}$/.test(inputs.review)||!row.get(inputs.review)||row.getValue('sys_created_by')!==gs.getUserName()||row.getValue('disposition')!=='Inspected'||note.length<12||note.length>1000)return {error:'Unavailable'};
 row.setValue('rationale',note);
 row.setValue('disposition','Ready');
 return {saved:!!row.update()};
})(inputs);
