import api from '@/api/api';

export const usersService = {
  list: (params?: { role?: string; status?: string; search?: string }) => api.get('/users/', { params }),
  inviteBatch: (emails: string[], role: string) => api.post('/auth/invite/', { emails, role }),
};
