export class SportsHallService {
  constructor() {
    this.tableName = "x_1952810_sports_h_sports_hall";
  }

  async list(filters = {}) {
    try {
      const searchParams = new URLSearchParams(filters);
      searchParams.set('sysparm_display_value', 'all');
      searchParams.set('sysparm_limit', '100');
      
      const response = await fetch(`/api/now/table/${this.tableName}?${searchParams.toString()}`, {
        method: "GET",
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Failed to fetch sports halls');
      }
      
      const { result } = await response.json();
      return result || [];
      
    } catch (error) {
      console.error('Error fetching sports halls:', error);
      throw error;
    }
  }

  async get(sysId) {
    try {
      const response = await fetch(`/api/now/table/${this.tableName}/${sysId}?sysparm_display_value=all`, {
        method: "GET",
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Failed to fetch sports hall');
      }
      
      const { result } = await response.json();
      return result;
      
    } catch (error) {
      console.error('Error fetching sports hall:', error);
      throw error;
    }
  }
}