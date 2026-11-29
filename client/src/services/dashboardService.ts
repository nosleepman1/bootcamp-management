import api from '@/api/api';

export const dashboardService = {
  getStats: () => api.get('/dashboard/stats/'),
  getHealth: () => api.get('/health/'),
};
