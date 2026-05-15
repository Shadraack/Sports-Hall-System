import '@servicenow/sdk/global'
import { Role } from '@servicenow/sdk/core'

// Sports Hall Admin Role - Can manage inventory, review/approve/reject booking requests, and view dashboards
export const sportsHallAdmin = Role({
    name: 'x_1952810_sports_h.sports_hall_admin',
    description: 'Can manage sports hall inventory, review/approve/reject booking requests, and view dashboards',
    grantable: true,
    can_delegate: true,
    elevated_privilege: false
})

// Sports Hall User Role - Can view available sports halls and submit booking requests
export const sportsHallUser = Role({
    name: 'x_1952810_sports_h.sports_hall_user', 
    description: 'Can view available sports halls and submit booking requests',
    grantable: true,
    can_delegate: true,
    elevated_privilege: false
})