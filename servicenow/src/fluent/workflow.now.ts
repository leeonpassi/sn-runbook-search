import { Acl, ApplicationMenu, BusinessRule, Record, RestMessage, Role, StringColumn, Table } from '@servicenow/sdk/core'

export const requester = Role({
    name: 'x_lab_runbook.requester',
    description: 'Submit Field Instructions requests and read own results',
})

export const x_lab_runbook_request = Table({
    name: 'x_lab_runbook_request',
    label: 'Field Instructions Request',
    accessibleFrom: 'package_private',
    allowWebServiceAccess: false,
    createAccessControls: false,
    schema: {
        firmware: StringColumn({ label: 'Installed firmware', maxLength: 40, mandatory: true }),
        question: StringColumn({ label: 'Technician question', maxLength: 200, mandatory: true }),
        stage: StringColumn({ label: 'Processing state', maxLength: 40, readOnly: true, default: 'queued' }),
        outcome: StringColumn({ label: 'Advisory result', maxLength: 8000, readOnly: true }),
        trace_id: StringColumn({ label: 'API trace ID', maxLength: 64, readOnly: true }),
    },
})

Acl({ $id: Now.ID['submit'], type: 'record', table: 'x_lab_runbook_request', operation: 'create', roles: [requester] })
Acl({ $id: Now.ID['own'], type: 'record', table: 'x_lab_runbook_request', operation: 'read', roles: [requester],
    script: 'answer = current.getValue("sys_created_by") == gs.getUserName();' })
Acl({ $id: Now.ID['no-edit'], type: 'record', table: 'x_lab_runbook_request', operation: 'write', script: 'answer = false;' })
Acl({ $id: Now.ID['no-delete'], type: 'record', table: 'x_lab_runbook_request', operation: 'delete', script: 'answer = false;' })

const menu = ApplicationMenu({ $id: Now.ID['menu'], title: 'Field Instructions', roles: [requester], active: true })
Record({
    $id: Now.ID['list'], table: 'sys_app_module',
    data: { title: 'Requests', application: menu, link_type: 'LIST', name: 'x_lab_runbook_request',
            roles: ['x_lab_runbook.requester'], active: true, order: 100 },
})

RestMessage({
    $id: Now.ID['gateway'], name: 'Field Instructions',
    endpoint: 'https://gateway.invalid/ask',
    functions: [{ name: 'submit', httpMethod: 'POST', endpoint: 'https://gateway.invalid/ask' }],
})

BusinessRule({
    $id: Now.ID['initialize'], name: 'Clear caller-supplied results', table: 'x_lab_runbook_request',
    action: ['insert'], when: 'before', active: true, order: 100,
    script: "current.setValue('stage', 'queued'); current.setValue('outcome', ''); current.setValue('trace_id', '');",
})

BusinessRule({
    $id: Now.ID['dispatch'], name: 'Dispatch Field Instructions', table: 'x_lab_runbook_request',
    action: ['insert'], when: 'async', active: true, order: 200,
    script: Now.include('../server/dispatch.server.js'),
})
