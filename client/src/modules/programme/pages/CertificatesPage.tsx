import React, { useMemo } from 'react';
import { Award, Send, CheckCircle2, Clock } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { programmeService } from '../services/programmeService';
import type { CertificatApprenant } from '../types/programme';
import { StatCard } from '../components/ui/StatCard';
import { DataTable, type ColumnDef } from '../components/ui/DataTable';
import { Button } from '@/components/ui/button';

export const CertificatesPage: React.FC = () => {
  const queryClient = useQueryClient();

  const { data: certificats = [], isLoading } = useQuery({
    queryKey: ['certificatsList'],
    queryFn: () => programmeService.getCertificats(),
  });

  const sendMutation = useMutation({
    mutationFn: (id: string) => programmeService.envoyerCertificat(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['certificatsList'] });
    },
  });

  const columns = useMemo<ColumnDef<CertificatApprenant>[]>(
    () => [
      {
        accessorKey: 'apprenant_nom',
        header: 'Apprenant Lauréat',
        cell: ({ row }) => (
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-xl bg-[#FF6B0B]/10 flex items-center justify-center shrink-0">
              <Award className="size-4 text-[#FF6B0B]" />
            </div>
            <div>
              <p className="font-bold text-sm text-slate-900 dark:text-white">
                {row.original.apprenant_nom}
              </p>
              <p className="text-xs text-slate-400">{row.original.apprenant_email}</p>
            </div>
          </div>
        ),
      },
      {
        accessorKey: 'cohorte_nom',
        header: 'Cohorte & Programme',
        cell: ({ row }) => (
          <div>
            <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
              {row.original.cohorte_nom}
            </p>
            <p className="text-[11px] text-slate-400">{row.original.programme_nom}</p>
          </div>
        ),
      },
      {
        accessorKey: 'moyenne_projets',
        header: 'Score Projets',
        cell: ({ row }) => (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            {row.original.moyenne_projets}%
          </span>
        ),
      },
      {
        accessorKey: 'statut',
        header: 'Statut d’envoi',
        cell: ({ row }) =>
          row.original.statut === 'ENVOYE' ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="size-3.5" />
              Envoyé ({row.original.date_envoi})
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <Clock className="size-3.5" />
              En attente d’envoi
            </span>
          ),
      },
      {
        header: 'Action',
        cell: ({ row }) =>
          row.original.statut === 'EN_ATTENTE' ? (
            <Button
              size="sm"
              onClick={() => sendMutation.mutate(row.original.id)}
              className="h-8 px-3 rounded-xl bg-[#FF6B0B] hover:bg-[#ff7a24] text-white text-xs font-semibold"
            >
              <Send className="size-3.5 mr-1.5" />
              Envoyer Certificat
            </Button>
          ) : (
            <span className="text-xs text-slate-400 font-medium">Déjà transmis</span>
          ),
      },
    ],
    [sendMutation]
  );

  const sentCount = certificats.filter((c) => c.statut === 'ENVOYE').length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Certificats & Diplômes
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Génération et expédition des certificats de fin de formation aux apprenants validés.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Certificats Générés"
          value={certificats.length}
          subtitle="Fin de parcours validée"
          icon={Award}
        />
        <StatCard
          title="Certificats Envoyés"
          value={sentCount}
          subtitle="Transmis par email aux lauréats"
          icon={CheckCircle2}
        />
        <StatCard
          title="En Attente"
          value={certificats.length - sentCount}
          subtitle="Prêts pour expédition"
          icon={Clock}
        />
      </div>

      <DataTable
        columns={columns}
        data={certificats}
        isLoading={isLoading}
        searchPlaceholder="Rechercher un lauréat ou une cohorte..."
        emptyMessage="Aucun certificat généré."
      />
    </div>
  );
};
