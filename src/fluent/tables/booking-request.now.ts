import '@servicenow/sdk/global'
import { Table, StringColumn, DateTimeColumn, ReferenceColumn, ChoiceColumn } from '@servicenow/sdk/core'

// Booking Request table to manage reservations
export const x_1952810_sports_h_booking_request = Table({
    name: 'x_1952810_sports_h_booking_request',
    label: 'Booking Request',
    extends: 'task',
    schema: {
        requester: ReferenceColumn({
            label: 'Requester',
            referenceTable: 'sys_user',
            mandatory: true,
            active: true
        }),
        sports_hall: ReferenceColumn({
            label: 'Sports Hall',
            referenceTable: 'x_1952810_sports_h_sports_hall',
            mandatory: true,
            active: true
        }),
        start_time: DateTimeColumn({
            label: 'Start Time',
            mandatory: true,
            active: true
        }),
        end_time: DateTimeColumn({
            label: 'End Time',
            mandatory: true,
            active: true
        }),
        purpose: StringColumn({
            label: 'Purpose',
            maxLength: 500,
            mandatory: true,
            active: true
        }),
        booking_status: ChoiceColumn({
            label: 'Booking Status',
            mandatory: true,
            dropdown: 'dropdown_without_none',
            default: 'requested',
            choices: {
                requested: { label: 'Requested', sequence: 0 },
                approved: { label: 'Approved', sequence: 1 },
                rejected: { label: 'Rejected', sequence: 2 },
                completed: { label: 'Completed', sequence: 3 },
                cancelled: { label: 'Cancelled', sequence: 4 }
            }
        })
    },
    display: 'number',
    extensible: false,
    accessible_from: 'public',
    caller_access: 'tracking',
    actions: ['create', 'read', 'update', 'delete'],
    allow_web_service_access: true,
    audit: true,
    auto_number: {
        prefix: 'BRQ',
        number: 1000,
        number_of_digits: 7
    }
})