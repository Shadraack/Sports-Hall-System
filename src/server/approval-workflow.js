import { gs, GlideRecord } from '@servicenow/glide'

export function triggerApprovalWorkflow(current, previous) {
    // Trigger approval workflow when booking status changes to 'requested'
    if (current.getValue('booking_status') === 'requested' && 
        (!previous || previous.getValue('booking_status') !== 'requested')) {
        
        // Check if sports hall requires approval (capacity > 100 or high-demand facilities)
        const sportsHallGr = new GlideRecord('x_1952810_sports_h_sports_hall')
        if (sportsHallGr.get(current.getValue('sports_hall'))) {
            const capacity = parseInt(sportsHallGr.getValue('capacity'))
            const facilityName = sportsHallGr.getValue('name')
            
            // Auto-approve small capacity bookings (≤ 50 people) during off-peak hours
            if (capacity <= 50 && isOffPeakTime(current.getValue('start_time'))) {
                current.setValue('booking_status', 'approved')
                current.setValue('comments', 'Auto-approved: Small capacity booking during off-peak hours')
                gs.addInfoMessage(`Booking automatically approved for ${facilityName}`)
                return
            }
            
            // Require manual approval for large capacity or peak-time bookings
            current.setValue('approval', 'requested')
            current.setValue('comments', 'Approval required: Large capacity facility or peak-time booking')
            
            // Create approval record (simulated since we can't create actual approval records in Fluent)
            gs.addInfoMessage(`Approval workflow initiated for ${facilityName} booking`)
        }
    }
}

export function processApprovalDecision(current, previous) {
    // Process approval decisions
    if (!previous) return
    
    const oldApproval = previous.getValue('approval') || 'not requested'
    const newApproval = current.getValue('approval') || 'not requested'
    
    if (oldApproval !== newApproval) {
        if (newApproval === 'approved') {
            current.setValue('booking_status', 'approved')
            current.setValue('comments', 'Booking approved by administrator')
            gs.addInfoMessage('Booking request has been approved!')
            
            // Update sports hall status if needed
            updateSportsHallStatus(current.getValue('sports_hall'), 'reserved')
            
        } else if (newApproval === 'rejected') {
            current.setValue('booking_status', 'rejected')
            current.setValue('comments', 'Booking rejected by administrator')
            gs.addInfoMessage('Booking request has been rejected.')
        }
    }
}

export function autoCompleteBookings() {
    // Auto-complete bookings after end time (scheduled script functionality)
    const now = new Date()
    const bookingsToComplete = new GlideRecord('x_1952810_sports_h_booking_request')
    
    bookingsToComplete.addQuery('booking_status', 'approved')
    bookingsToComplete.addQuery('end_time', '<', now.toISOString().slice(0, 19).replace('T', ' '))
    bookingsToComplete.query()
    
    while (bookingsToComplete.next()) {
        bookingsToComplete.setValue('booking_status', 'completed')
        bookingsToComplete.setValue('comments', 'Auto-completed: Booking end time passed')
        bookingsToComplete.update()
        
        // Free up the sports hall
        updateSportsHallStatus(bookingsToComplete.getValue('sports_hall'), 'available')
    }
}

function isOffPeakTime(startTimeStr) {
    // Define off-peak hours (before 9 AM or after 6 PM on weekdays, anytime on weekends)
    const startTime = new Date(startTimeStr)
    const hour = startTime.getHours()
    const day = startTime.getDay() // 0 = Sunday, 6 = Saturday
    
    // Weekend bookings are considered off-peak
    if (day === 0 || day === 6) return true
    
    // Weekday off-peak hours
    return hour < 9 || hour >= 18
}

function updateSportsHallStatus(sportsHallSysId, newStatus) {
    // Update sports hall status
    const sportsHallGr = new GlideRecord('x_1952810_sports_h_sports_hall')
    if (sportsHallGr.get(sportsHallSysId)) {
        sportsHallGr.setValue('status', newStatus)
        sportsHallGr.update()
    }
}