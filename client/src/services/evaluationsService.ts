import api from '@/api/api';

export const evaluationsService = {
  getAssignments: (cohortId?: string) => api.get('/evaluations/assignments/', { params: cohortId ? { cohort: cohortId } : {} }),
  submitDeliverable: (data: { assignment: string; repository_url: string; demo_url?: string; notes?: string }) => api.post('/evaluations/deliverables/', data),
  gradeDeliverable: (id: string, data: { score: number; feedback: string; status: 'approved' | 'rejected' }) => api.post(`/evaluations/deliverables/${id}/grade/`, data),
};
