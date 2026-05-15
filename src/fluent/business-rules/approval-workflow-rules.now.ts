import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { triggerApprovalWorkflow, processApprovalDecision } from '../../server/approval-workflow.js'

// Business Rule: Trigger approval workflow
BusinessRule({
    $id: Now.ID['approval_workflow_trigger'],
    name: 'Approval Workflow Trigger',
    table: 'x_1952810_sports_h_booking_request',
    when: 'before',
    action: ['insert', 'update'],
    script: triggerApprovalWorkflow,
    order: 150,
    active: true,
    description: 'Triggers approval workflow for booking requests based on facility capacity and timing'
})

// Business Rule: Process approval decisions
BusinessRule({
    $id: Now.ID['approval_decision_processor'],
    name: 'Approval Decision Processor',
    table: 'x_1952810_sports_h_booking_request',
    when: 'before',
    action: ['update'],
    script: processApprovalDecision,
    order: 160,
    active: true,
    description: 'Processes approval decisions and updates booking status accordingly'
})