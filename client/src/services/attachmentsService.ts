import api from '@/api/api';

export const attachmentsService = {
  upload: (file: File) => {
    const form = new FormData();
    form.append('file', file);
    return api.post('/attachments/', form, { headers: { 'Content-Type': 'multipart/form-data' } });
  },
  remove: (id: string) => api.delete(`/attachments/${id}/`),
};
