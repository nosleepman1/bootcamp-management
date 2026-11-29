import api from '@/api/api';

export const certificatesService = {
  list: () => api.get('/certificates/'),
  create: (data: { enrollment: string; file_path: string }) => api.post('/certificates/', data),
  send: (id: string) => api.post(`/certificates/${id}/send/`),
};
