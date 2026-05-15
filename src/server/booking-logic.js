import { gs, GlideRecord } from '@servicenow/glide'

export function validateBookingConflicts(current, previous) {
    // Check for booking conflicts when creating or updating booking requests
    if (!current.getValue('sports_hall') || !current.getValue('start_time') || !current.getValue('end_time')) {
        return; // Skip validation if required fields are empty
    }
    
    const startTime = current.getValue('start_time')
    const endTime = current.getValue('end_time')
    const sportsHall = current.getValue('sports_hall')
    const currentSysId = current.getUniqueValue()
    
    // Validate end time is after start time
    if (new Date(endTime) <= new Date(startTime)) {
        gs.addErrorMessage('End time must be after start time')
        current.setAbortAction(true)
        return
    }
    
    // Check for conflicts with existing approved bookings
    const conflictCheck = new GlideRecord('x_1952810_sports_h_booking_request')
    conflictCheck.addQuery('sports_hall', sportsHall)
    conflictCheck.addQuery('booking_status', 'approved')
    if (currentSysId) {
        conflictCheck.addQuery('sys_id', '!=', currentSysId)
    }
    
    // Check for time overlap
    conflictCheck.addQuery('start_time', '<=', endTime)
    conflictCheck.addQuery('end_time', '>=', startTime)
    conflictCheck.query()
    
    if (conflictCheck.hasNext()) {
        gs.addErrorMessage('Time conflict: The selected sports hall is already booked during this time period')
        current.setAbortAction(true)
    }
}

export function setDefaultRequester(current, previous) {
    // Set the requester to the current user if not specified
    if (!current.getValue('requester')) {
        current.setValue('requester', gs.getUserID())
    }
    
    // Set default booking status to requested if not specified
    if (!current.getValue('booking_status')) {
        current.setValue('booking_status', 'requested')
    }
}

export function notifyBookingStatusChange(current, previous) {
    // Notify requester when booking status changes
    if (!previous) return // Skip for new records
    
    const oldStatus = previous.getValue('booking_status')
    const newStatus = current.getValue('booking_status')
    
    if (oldStatus !== newStatus && newStatus === 'approved') {
        gs.addInfoMessage(`Booking request ${current.getDisplayValue('number')} has been approved!`)
    } else if (oldStatus !== newStatus && newStatus === 'rejected') {
        gs.addInfoMessage(`Booking request ${current.getDisplayValue('number')} has been rejected.`)
    }
}