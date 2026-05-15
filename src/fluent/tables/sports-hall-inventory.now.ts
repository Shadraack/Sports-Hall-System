import '@servicenow/sdk/global'
import { Table, StringColumn, IntegerColumn, ChoiceColumn } from '@servicenow/sdk/core'

// Sports Hall Inventory table to track facilities
export const x_1952810_sports_h_sports_hall = Table({
    name: 'x_1952810_sports_h_sports_hall',
    label: 'Sports Hall Inventory',
    schema: {
        name: StringColumn({ 
            label: 'Name', 
            maxLength: 100,
            mandatory: true,
            active: true
        }),
        location: StringColumn({ 
            label: 'Location', 
            maxLength: 255,
            mandatory: true,
            active: true
        }),
        capacity: IntegerColumn({ 
            label: 'Capacity', 
            mandatory: true,
            active: true
        }),
        available_sports: StringColumn({ 
            label: 'Available Sports', 
            maxLength: 500,
            mandatory: false,
            active: true
        }),
        status: ChoiceColumn({
            label: 'Status',
            mandatory: true,
            dropdown: 'dropdown_without_none',
            default: 'available',
            choices: {
                available: { label: 'Available', sequence: 0 },
                maintenance: { label: 'Under Maintenance', sequence: 1 },
                reserved: { label: 'Reserved', sequence: 2 },
                closed: { label: 'Closed', sequence: 3 }
            }
        }),
        description: StringColumn({ 
            label: 'Description', 
            maxLength: 1000,
            mandatory: false,
            active: true
        })
    },
    display: 'name',
    extensible: false,
    accessible_from: 'public',
    caller_access: 'tracking',
    actions: ['create', 'read', 'update', 'delete'],
    allow_web_service_access: true,
    audit: true
})