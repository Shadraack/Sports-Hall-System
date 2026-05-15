import React, { useState, useEffect, useMemo } from 'react';
import { SportsHallService } from './services/SportsHallService.js';
import { BookingService } from './services/BookingService.js';
import SportsHallList from './components/SportsHallList.jsx';
import BookingForm from './components/BookingForm.jsx';
import MyBookings from './components/MyBookings.jsx';
import './app.css';

export default function App() {
  const sportsHallService = useMemo(() => new SportsHallService(), []);
  const bookingService = useMemo(() => new BookingService(), []);
  
  const [activeTab, setActiveTab] = useState('browse');
  const [sportsHalls, setSportsHalls] = useState([]);
  const [myBookings, setMyBookings] = useState([]);
  const [selectedHall, setSelectedHall] = useState(null);
  const [loading, setLoading] = useState(false);

  // Load sports halls on component mount
  useEffect(() => {
    const loadSportsHalls = async () => {
      setLoading(true);
      try {
        const halls = await sportsHallService.list({ status: 'available' });
        setSportsHalls(halls);
      } catch (error) {
        console.error('Error loading sports halls:', error);
      } finally {
        setLoading(false);
      }
    };
    loadSportsHalls();
  }, [sportsHallService]);

  // Load user's bookings when My Bookings tab is active
  useEffect(() => {
    if (activeTab === 'bookings') {
      const loadMyBookings = async () => {
        setLoading(true);
        try {
          const bookings = await bookingService.getMyBookings();
          setMyBookings(bookings);
        } catch (error) {
          console.error('Error loading bookings:', error);
        } finally {
          setLoading(false);
        }
      };
      loadMyBookings();
    }
  }, [activeTab, bookingService]);

  const refreshData = async () => {
    const halls = await sportsHallService.list({ status: 'available' });
    setSportsHalls(halls);
    
    if (activeTab === 'bookings') {
      const bookings = await bookingService.getMyBookings();
      setMyBookings(bookings);
    }
  };

  const handleBookingSubmit = async () => {
    setSelectedHall(null);
    await refreshData();
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🏟️ Sports Hall Booking Portal</h1>
        <nav className="tab-nav">
          <button 
            className={activeTab === 'browse' ? 'tab-button active' : 'tab-button'}
            onClick={() => setActiveTab('browse')}
          >
            Browse Facilities
          </button>
          <button 
            className={activeTab === 'bookings' ? 'tab-button active' : 'tab-button'}
            onClick={() => setActiveTab('bookings')}
          >
            My Bookings
          </button>
        </nav>
      </header>

      <main className="app-content">
        {loading && <div className="loading">Loading...</div>}
        
        {activeTab === 'browse' && !selectedHall && (
          <SportsHallList 
            sportsHalls={sportsHalls}
            onSelectHall={setSelectedHall}
          />
        )}
        
        {activeTab === 'browse' && selectedHall && (
          <BookingForm 
            sportsHall={selectedHall}
            bookingService={bookingService}
            onBack={() => setSelectedHall(null)}
            onSubmit={handleBookingSubmit}
          />
        )}
        
        {activeTab === 'bookings' && (
          <MyBookings 
            bookings={myBookings}
            bookingService={bookingService}
            onRefresh={refreshData}
          />
        )}
      </main>
    </div>
  );
}