import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'
import sportsHallPortal from '../../client/index.html'

export const sports_hall_booking_portal = UiPage({
    $id: Now.ID['sports_hall_portal'],
    endpoint: 'x_1952810_sports_h_booking_portal.do',
    description: 'Sports Hall Booking Portal - React-based interface for users to browse facilities, submit booking requests, and manage their reservations',
    category: 'general',
    html: sportsHallPortal,
    direct: true
})