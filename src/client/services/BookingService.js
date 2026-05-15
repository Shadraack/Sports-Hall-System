export class BookingService {
  constructor() {
    this.tableName = "x_1952810_sports_h_booking_request";
  }

  async create(bookingData) {
    try {
      const response = await fetch(`/api/now/table/${this.tableName}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
        body: JSON.stringify(bookingData),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Failed to create booking request');
      }
      
      const { result } = await response.json();
      return result;
      
    } catch (error) {
      console.error('Error creating booking:', error);
      throw error;
    }
  }

  async getMyBookings() {
    try {
      const searchParams = new URLSearchParams();
      searchParams.set('sysparm_display_value', 'all');
      searchParams.set('sysparm_query', 'requesterISNOTEMPTY^ORDERBYDESCsys_created_on');
      searchParams.set('sysparm_limit', '50');
      
      const response = await fetch(`/api/now/table/${this.tableName}?${searchParams.toString()}`, {
        method: "GET",
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Failed to fetch bookings');
      }
      
      const { result } = await response.json();
      return result || [];
      
    } catch (error) {
      console.error('Error fetching my bookings:', error);
      throw error;
    }
  }

  async update(sysId, data) {
    try {
      const response = await fetch(`/api/now/table/${this.tableName}/${sysId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
        body: JSON.stringify(data),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Failed to update booking');
      }
      
      const { result } = await response.json();
      return result;
      
    } catch (error) {
      console.error('Error updating booking:', error);
      throw error;
    }
  }

  async cancel(sysId) {
    return this.update(sysId, { booking_status: 'cancelled' });
  }
}