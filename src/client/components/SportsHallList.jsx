import React from 'react';
import './SportsHallList.css';

export default function SportsHallList({ sportsHalls, onSelectHall }) {
  if (!sportsHalls || sportsHalls.length === 0) {
    return (
      <div className="sports-hall-list">
        <h2>Available Sports Halls</h2>
        <div className="no-results">
          <p>No sports halls are currently available for booking.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="sports-hall-list">
      <h2>Available Sports Halls ({sportsHalls.length})</h2>
      <div className="hall-grid">
        {sportsHalls.map(hall => {
          const name = typeof hall.name === 'object' ? hall.name.display_value : hall.name;
          const location = typeof hall.location === 'object' ? hall.location.display_value : hall.location;
          const capacity = typeof hall.capacity === 'object' ? hall.capacity.display_value : hall.capacity;
          const availableSports = typeof hall.available_sports === 'object' ? hall.available_sports.display_value : hall.available_sports;
          const description = typeof hall.description === 'object' ? hall.description.display_value : hall.description;
          const status = typeof hall.status === 'object' ? hall.status.display_value : hall.status;
          
          return (
            <div key={typeof hall.sys_id === 'object' ? hall.sys_id.value : hall.sys_id} className="hall-card">
              <div className="hall-header">
                <h3 className="hall-name">{name}</h3>
                <span className={`status-badge ${status.toLowerCase()}`}>
                  {status}
                </span>
              </div>
              
              <div className="hall-details">
                <p className="hall-location">📍 {location}</p>
                <p className="hall-capacity">👥 Capacity: {capacity} people</p>
                
                {availableSports && (
                  <div className="sports-tags">
                    {availableSports.split(',').map((sport, index) => (
                      <span key={index} className="sport-tag">
                        {sport.trim()}
                      </span>
                    ))}
                  </div>
                )}
                
                {description && (
                  <p className="hall-description">{description}</p>
                )}
              </div>
              
              <div className="hall-actions">
                <button 
                  className="book-button"
                  onClick={() => onSelectHall(hall)}
                  disabled={status !== 'available'}
                >
                  {status === 'available' ? 'Book Now' : 'Unavailable'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}