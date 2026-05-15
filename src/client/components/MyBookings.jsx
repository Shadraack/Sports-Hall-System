import React from 'react';
import './MyBookings.css';

export default function MyBookings({ bookings, bookingService, onRefresh }) {
  const formatDateTime = (dateTimeStr) => {
    if (!dateTimeStr) return 'N/A';
    
    const dateTime = typeof dateTimeStr === 'object' ? dateTimeStr.display_value : dateTimeStr;
    const date = new Date(dateTime);
    
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const getStatusClass = (status) => {
    const statusValue = typeof status === 'object' ? status.display_value : status;
    return `status-badge ${statusValue?.toLowerCase() || 'unknown'}`;
  };

  const handleCancel = async (booking) => {
    const bookingSysId = typeof booking.sys_id === 'object' ? booking.sys_id.value : booking.sys_id;
    const bookingNumber = typeof booking.number === 'object' ? booking.number.display_value : booking.number;
    
    if (window.confirm(`Are you sure you want to cancel booking ${bookingNumber}?`)) {
      try {
        await bookingService.cancel(bookingSysId);
        onRefresh();
      } catch (error) {
        alert('Failed to cancel booking: ' + error.message);
      }
    }
  };

  const canCancel = (booking) => {
    const status = typeof booking.booking_status === 'object' ? 
      booking.booking_status.display_value : booking.booking_status;
    const startTime = typeof booking.start_time === 'object' ? 
      booking.start_time.display_value : booking.start_time;
    
    // Can only cancel if status is requested or approved, and start time is in the future
    const isRequestedOrApproved = ['requested', 'approved'].includes(status?.toLowerCase());
    const isFuture = new Date(startTime) > new Date();
    
    return isRequestedOrApproved && isFuture;
  };

  if (!bookings || bookings.length === 0) {
    return (
      <div className="my-bookings">
        <h2>My Bookings</h2>
        <div className="no-bookings">
          <div className="no-bookings-icon">📅</div>
          <p>You haven't made any booking requests yet.</p>
          <p>Browse available facilities to make your first booking!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="my-bookings">
      <div className="bookings-header">
        <h2>My Bookings ({bookings.length})</h2>
        <button className="refresh-button" onClick={onRefresh}>
          🔄 Refresh
        </button>
      </div>

      <div className="bookings-list">
        {bookings.map(booking => {
          const bookingNumber = typeof booking.number === 'object' ? 
            booking.number.display_value : booking.number;
          const sportsHall = typeof booking.sports_hall === 'object' ? 
            booking.sports_hall.display_value : booking.sports_hall;
          const purpose = typeof booking.purpose === 'object' ? 
            booking.purpose.display_value : booking.purpose;
          const status = typeof booking.booking_status === 'object' ? 
            booking.booking_status.display_value : booking.booking_status;
          const startTime = typeof booking.start_time === 'object' ? 
            booking.start_time.display_value : booking.start_time;
          const endTime = typeof booking.end_time === 'object' ? 
            booking.end_time.display_value : booking.end_time;
          const createdOn = typeof booking.sys_created_on === 'object' ? 
            booking.sys_created_on.display_value : booking.sys_created_on;

          return (
            <div key={typeof booking.sys_id === 'object' ? booking.sys_id.value : booking.sys_id} 
                 className="booking-card">
              <div className="booking-header">
                <div className="booking-info">
                  <h3 className="booking-number">{bookingNumber}</h3>
                  <span className={getStatusClass(booking.booking_status)}>
                    {status}
                  </span>
                </div>
                <div className="booking-date">
                  Requested: {formatDateTime(createdOn)}
                </div>
              </div>

              <div className="booking-details">
                <div className="detail-row">
                  <span className="detail-label">🏟️ Facility:</span>
                  <span className="detail-value">{sportsHall}</span>
                </div>
                
                <div className="detail-row">
                  <span className="detail-label">📅 Start:</span>
                  <span className="detail-value">{formatDateTime(startTime)}</span>
                </div>
                
                <div className="detail-row">
                  <span className="detail-label">🕐 End:</span>
                  <span className="detail-value">{formatDateTime(endTime)}</span>
                </div>
                
                <div className="detail-row">
                  <span className="detail-label">📝 Purpose:</span>
                  <span className="detail-value">{purpose}</span>
                </div>
              </div>

              {canCancel(booking) && (
                <div className="booking-actions">
                  <button 
                    className="cancel-booking-button"
                    onClick={() => handleCancel(booking)}
                  >
                    Cancel Booking
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}