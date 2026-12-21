(function dispatch(record) {
    var id = record.getUniqueValue();
    function value(field) { return record.getValue(field) || ''; }
    function finish(stage, text, trace) {
        var row = new GlideRecord('x_lab_runbook_request');
        if (!row.get(id) || row.getValue('stage') !== 'queued') return;
        row.setValue('stage', stage);
        row.setValue('outcome', String(text).slice(0, 8000));
        row.setValue('trace_id', String(trace || '').slice(0, 64));
        row.update();
    }
    if (value('stage') !== 'queued') return;
    if (gs.getProperty('x_lab_runbook.enabled', 'false') !== 'true') {
        finish('held', 'Outbound integration disabled.');
        return;
    }
    var trace = '';
    try {
        var request = new sn_ws.RESTMessageV2('Field Instructions', 'submit');
        request.setRequestHeader('Content-Type', 'application/json');
        request.setRequestHeader('Idempotency-Key', id);
        request.setHttpTimeout(55000);
        request.setRequestBody(JSON.stringify({version: value('firmware'), question: value('question')}));
        var response = request.execute();
        trace = response.getHeader('X-Request-ID');
        var code = Number(response.getStatusCode());
        if (code !== 200) {
            finish('failed', 'HTTP ' + code + '. Reconcile before submitting again.', trace);
            return;
        }
        var body = JSON.parse(response.getBody());
        var result;
        if (!Array.isArray(body.citations)) throw new Error();
        if (body.answer && !body.citations.length) throw new Error();
        result = body.answer || 'Insufficient evidence. Refer to a specialist.';
        body.citations.forEach(function (c) {
            result += '\n' + c.source + ' rev ' + c.revision + ' [' + c.start + ',' + c.end + ') ' + c.sha256;
        });
        finish('complete', result, trace);
    } catch (error) {
        finish('failed', 'Transport or response error. Reconcile before resubmission.', trace);
    }
})(current);
