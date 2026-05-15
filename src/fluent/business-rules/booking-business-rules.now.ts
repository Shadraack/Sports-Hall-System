import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { validateBookingConflicts, setDefaultRequester, notifyBookingStatusChange } from '../../server/booking-logic.js'

// Business Rule: Validate booking conflicts before insert/update
BusinessRule({
    $id: Now.ID['booking_conflict_validation'],
    name: 'Booking Conflict Validation',
    table: 'x_1952810_sports_h_booking_request',
    when: 'before',
    action: ['insert', 'update'],
    script: validateBookingConflicts,
    order: 100,
    active: true,
    description: 'Validates that booking times do not conflict with existing approved bookings'
})

// Business Rule: Set default values before insert
BusinessRule({
    $id: Now.ID['booking_default_values'],
    name: 'Set Booking Default Values',
    table: 'x_1952810_sports_h_booking_request',
    when: 'before',
    action: ['insert'],
    script: setDefaultRequester,
    order: 50,
    active: true,
    description: 'Sets default requester and booking status for new booking requests'
})

// Business Rule: Notify status changes after update
BusinessRule({
    $id: Now.ID['booking_status_notification'],
    name: 'Booking Status Notification',
    table: 'x_1952810_sports_h_booking_request',
    when: 'after',
    action: ['update'],
    script: notifyBookingStatusChange,
    order: 200,
    active: true,
    description: 'Notifies users when booking status changes to approved or rejected'
})