import React, { useState } from 'react';
import './BookingForm.css';

export default function BookingForm({ sportsHall, bookingService, onBack, onSubmit }) {
  const [formData, setFormData] = useState({
    startTime: '',
    endTime: '',
    purpose: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError(''); // Clear errors when user types
  };

  const validateForm = () => {
    if (!formData.startTime || !formData.endTime || !formData.purpose.trim()) {
      setError('Please fill in all required fields');
      return false;
    }

    const startDate = new Date(formData.startTime);
    const endDate = new Date(formData.endTime);
    const now = new Date();

    if (startDate <= now) {
      setError('Start time must be in the future');
      return false;
    }

    if (endDate <= startDate) {
      setError('End time must be after start time');
      return false;
    }

    const duration = (endDate - startDate) / (1000 * 60 * 60); // hours
    if (duration < 0.5) {
      setError('Booking must be at least 30 minutes long');
      return false;
    }

    if (duration > 8) {
      setError('Booking cannot exceed 8 hours');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    setError('');

    try {
      const sportsHallSysId = typeof sportsHall.sys_id === 'object' ? 
        sportsHall.sys_id.value : sportsHall.sys_id;

      const bookingData = {
        sports_hall: sportsHallSysId,
        start_time: formData.startTime,
        end_time: formData.endTime,
        purpose: formData.purpose,
        booking_status: 'requested'
      };

      await bookingService.create(bookingData);
      setSuccess(true);
      
      setTimeout(() => {
        onSubmit();
      }, 2000);
      
    } catch (err) {
      setError(err.message || 'Failed to submit booking request');
    } finally {
      setLoading(false);
    }
  };

  const hallName = typeof sportsHall.name === 'object' ? 
    sportsHall.name.display_value : sportsHall.name;
  const hallLocation = typeof sportsHall.location === 'object' ? 
    sportsHall.location.display_value : sportsHall.location;
  const hallCapacity = typeof sportsHall.capacity === 'object' ? 
    sportsHall.capacity.display_value : sportsHall.capacity;

  if (success) {
    return (
      <div className="booking-form">
        <div className="success-message">
          <div className="success-icon">✓</div>
          <h2>Booking Request Submitted!</h2>
          <p>Your booking request for <strong>{hallName}</strong> has been submitted successfully.</p>
          <p>You'll receive a notification once it's reviewed.</p>
          <button className="back-button" onClick={onSubmit}>
            Continue Browsing
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-form">
      <div className="form-header">
        <button className="back-button" onClick={onBack}>
          ← Back to Facilities
        </button>
        <h2>Book {hallName}</h2>
      </div>

      <div className="facility-summary">
        <h3>📍 {hallLocation}</h3>
        <p>👥 Capacity: {hallCapacity} people</p>
      </div>

      <form onSubmit={handleSubmit} className="booking-form-content">
        <div className="form-group">
          <label htmlFor="startTime">Start Time *</label>
          <input
            type="datetime-local"
            id="startTime"
            name="startTime"
            value={formData.startTime}
            onChange={handleInputChange}
            required
            disabled={loading}
            min={new Date().toISOString().slice(0, 16)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="endTime">End Time *</label>
          <input
            type="datetime-local"
            id="endTime"
            name="endTime"
            value={formData.endTime}
            onChange={handleInputChange}
            required
            disabled={loading}
            min={formData.startTime || new Date().toISOString().slice(0, 16)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="purpose">Purpose/Event Description *</label>
          <textarea
            id="purpose"
            name="purpose"
            value={formData.purpose}
            onChange={handleInputChange}
            required
            disabled={loading}
            rows={4}
            placeholder="Describe the purpose of your booking (e.g., Basketball tournament, Training session, etc.)"
            maxLength={500}
          />
          <small className="char-count">
            {formData.purpose.length}/500 characters
          </small>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <div className="form-actions">
          <button type="button" className="cancel-button" onClick={onBack} disabled={loading}>
            Cancel
          </button>
          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Booking Request'}
          </button>
        </div>
      </form>
    </div>
  );
}