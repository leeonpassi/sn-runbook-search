// Script step in a background Flow Designer action. Configure the named message first.
(function execute(inputs, outputs) {
    var payload = {version: String(inputs.firmware), question: String(inputs.question)};
    var request = new sn_ws.RESTMessageV2("Field instructions", "submit");
    request.setHttpTimeout(55000);
    request.setRequestHeader("Content-Type", "application/json");

    request.setRequestBody(JSON.stringify(payload));
    var response = request.execute();
    outputs.status = Number(response.getStatusCode());
    outputs.trace = response.getHeader("X-Request-ID") || "";
    outputs.result = outputs.status === 200 ? response.getBody() : "";
})(inputs, outputs);
