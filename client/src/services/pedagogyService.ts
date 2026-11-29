import api from '@/api/api';

export const pedagogyService = {
  getSessions: (cohortId?: string) => api.get('/pedagogy/sessions/', { params: cohortId ? { cohort: cohortId } : {} }),
  getAbsences: (cohortId?: string) => api.get('/pedagogy/absences/', { params: cohortId ? { cohort: cohortId } : {} }),
  justifyAbsence: (id: string, reason: string) => api.patch(`/pedagogy/absences/${id}/`, { is_justified: true, reason }),
};
