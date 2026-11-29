export type UserRole = 'admin' | 'organizer' | 'trainer' | 'learner';

export const ROLE_LABELS: Record<UserRole, string> = {
  admin: 'Administrateur',
  organizer: 'Gestionnaire',
  trainer: 'Formateur',
  learner: 'Apprenant',
};
