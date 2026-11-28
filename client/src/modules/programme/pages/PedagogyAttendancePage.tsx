import React, { useMemo, useState } from 'react';
import {
  BookOpenCheck,
  CalendarClock,
  CheckCircle2,
  AlertTriangle,
  Users,
  FolderGit2,
} from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { programmeService } from '../services/programmeService';
import type { SessionPedagogique, AbsenceSession } from '../types/programme';
import { StatCard } from '../components/ui/StatCard';
import { DataTable, type ColumnDef } from '../components/ui/DataTable';
import { Button } from '@/components/ui/button';

export const PedagogyAttendancePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'sessions' | 'absences'>('sessions');
  const queryClient = useQueryClient();

  const { data: sessions = [], isLoading: sessionsLoading } = useQuery({
    queryKey: ['sessionsPedagogiques'],
    queryFn: () => programmeService.getSessionsPedagogiques(),
  });

  const { data: absences = [], isLoading: absencesLoading } = useQuery({
    queryKey: ['absencesPedagogiques'],
    queryFn: () => programmeService.getAbsences(),
  });

  const toggleJustifyMutation = useMutation({
    mutationFn: (id: string) => programmeService.toggleAbsenceJustification(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['absencesPedagogiques'] });
    },
  });

  const sessionColumns = useMemo<ColumnDef<SessionPedagogique>[]>(
    () => [
      {
        accessorKey: 'titre',
        header: 'Session Pédagogique',
        cell: ({ row }) => (
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-xl bg-[#FF6B0B]/10 flex items-center justify-center shrink-0">
              <BookOpenCheck className="size-4 text-[#FF6B0B]" />
            </div>
            <div>
              <p className="font-bold text-slate-900 dark:text-white text-sm">
                {row.original.titre}
              </p>
              <p className="text-xs text-slate-400 line-clamp-1 max-w-md">
                {row.original.description}
              </p>
            </div>
          </div>
        ),
      },
      {
        accessorKey: 'cohorte_nom',
        header: 'Cohorte & Projet',
        cell: ({ row }) => (
          <div className="space-y-0.5">
            <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
              {row.original.cohorte_nom}
            </p>
            <p className="text-[11px] text-[#FF6B0B] font-semibold flex items-center gap-1">
              <FolderGit2 className="size-3" />
              {row.original.projet_nom}
            </p>
          </div>
        ),
      },
      {
        accessorKey: 'date_session',
        header: 'Créneau & Formateur',
        cell: ({ row }) => (
          <div className="text-xs">
            <p className="font-semibold text-slate-700 dark:text-slate-300">
              {row.original.date_session} ({row.original.heure_debut} - {row.original.heure_fin})
            </p>
            <p className="text-slate-400">Par {row.original.formateur_nom}</p>
          </div>
        ),
      },
      {
        accessorKey: 'nb_presents',
        header: 'Présences',
        cell: ({ row }) => (
          <div className="flex items-center gap-2 text-xs font-semibold">
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              {row.original.nb_presents} présents
            </span>
            {row.original.nb_absents > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400">
                {row.original.nb_absents} absent(s)
              </span>
            )}
          </div>
        ),
      },
    ],
    []
  );

  const absenceColumns = useMemo<ColumnDef<AbsenceSession>[]>(
    () => [
      {
        accessorKey: 'apprenant_nom',
        header: 'Apprenant',
        cell: ({ row }) => (
          <div>
            <p className="font-bold text-sm text-slate-900 dark:text-white">
              {row.original.apprenant_nom}
            </p>
            <p className="text-xs text-slate-400">{row.original.apprenant_email}</p>
          </div>
        ),
      },
      {
        accessorKey: 'session_titre',
        header: 'Cours & Cohorte',
        cell: ({ row }) => (
          <div>
            <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
              {row.original.session_titre}
            </p>
            <p className="text-[11px] text-slate-400">
              {row.original.cohorte_nom} • {row.original.date_session}
            </p>
          </div>
        ),
      },
      {
        accessorKey: 'motif',
        header: 'Motif',
        cell: ({ row }) => (
          <span className="text-xs text-slate-600 dark:text-slate-300">
            {row.original.motif || 'Non renseigné'}
          </span>
        ),
      },
      {
        accessorKey: 'est_justifiee',
        header: 'Statut',
        cell: ({ row }) =>
          row.original.est_justifiee ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="size-3.5" />
              Justifiée
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-600 dark:text-rose-400">
              <AlertTriangle className="size-3.5" />
              Non justifiée
            </span>
          ),
      },
      {
        header: 'Action',
        cell: ({ row }) => (
          <Button
            size="sm"
            variant="outline"
            onClick={() => toggleJustifyMutation.mutate(row.original.id)}
            className="h-8 text-xs rounded-xl"
          >
            {row.original.est_justifiee ? 'Marquer non justifiée' : 'Valider justificatif'}
          </Button>
        ),
      },
    ],
    [toggleJustifyMutation]
  );

  const justifiedCount = absences.filter((a) => a.est_justifiee).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Sessions Pédagogiques & Présences
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Planification des cours par projet et suivi de l’assiduité des apprenants.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Sessions Dispensées"
          value={sessions.length}
          subtitle="Cours liés aux projets"
          icon={CalendarClock}
        />
        <StatCard
          title="Absences Relevées"
          value={absences.length}
          subtitle={`${justifiedCount} justifiée(s)`}
          icon={AlertTriangle}
        />
        <StatCard
          title="Taux de Présence Moyen"
          value="94%"
          subtitle="Assiduité globale des cohortes"
          icon={Users}
        />
      </div>

      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-white/10 pb-1">
        <button
          onClick={() => setActiveTab('sessions')}
          className={`px-4 py-2 text-sm font-bold rounded-xl transition-colors ${
            activeTab === 'sessions'
              ? 'bg-[#FF6B0B]/10 text-[#FF6B0B]'
              : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Sessions de cours ({sessions.length})
        </button>
        <button
          onClick={() => setActiveTab('absences')}
          className={`px-4 py-2 text-sm font-bold rounded-xl transition-colors ${
            activeTab === 'absences'
              ? 'bg-[#FF6B0B]/10 text-[#FF6B0B]'
              : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Relevé des Absences ({absences.length})
        </button>
      </div>

      {activeTab === 'sessions' ? (
        <DataTable
          columns={sessionColumns}
          data={sessions}
          isLoading={sessionsLoading}
          searchPlaceholder="Rechercher une session pédagogique..."
          emptyMessage="Aucune session pédagogique enregistrée."
        />
      ) : (
        <DataTable
          columns={absenceColumns}
          data={absences}
          isLoading={absencesLoading}
          searchPlaceholder="Rechercher un apprenant ou un motif..."
          emptyMessage="Aucune absence enregistrée."
        />
      )}
    </div>
  );
};
