import React, { useState } from 'react';
import {
  FileCheck2,
  GitBranch,
  ExternalLink,
  CheckCircle2,
  XCircle,
  Clock,
  Star,
} from 'lucide-react';
import { StatCard } from '../components/ui/StatCard';
import { Button } from '@/components/ui/button';

interface LivrableEvaluation {
  id: string;
  projet_nom: string;
  cohorte_nom: string;
  apprenant_nom: string;
  apprenant_email: string;
  repo_url: string;
  demo_url?: string;
  date_soumission: string;
  score?: number;
  feedback?: string;
  statut: 'pending_review' | 'approved' | 'rejected';
}

const INITIAL_LIVRABLES: LivrableEvaluation[] = [
  {
    id: 'deliv-1',
    projet_nom: 'Plateforme E-learning Xarala',
    cohorte_nom: 'Cohorte Baol Tech 1',
    apprenant_nom: 'Awa Sow',
    apprenant_email: 'awa.sow@xarala.co',
    repo_url: 'https://github.com/nosleepman1/bootcamp-management',
    demo_url: 'https://academy.xarala.co',
    date_soumission: '2026-06-25',
    score: 96,
    feedback: 'Architecture Django REST & React 19 exemplaire, couverture de tests > 85%.',
    statut: 'approved',
  },
  {
    id: 'deliv-2',
    projet_nom: 'Systeme de Facturation & Paiement Wave / OM',
    cohorte_nom: 'Cohorte Baol Tech 1',
    apprenant_nom: 'Moussa Diop',
    apprenant_email: 'moussa.diop@xarala.co',
    repo_url: 'https://github.com/nosleepman1/bootcamp-management',
    date_soumission: '2026-06-28',
    statut: 'pending_review',
  },
  {
    id: 'deliv-3',
    projet_nom: 'Application Mobile de Gestion Agricole',
    cohorte_nom: 'Cohorte Dakar Alpha',
    apprenant_nom: 'Cheikh Fall',
    apprenant_email: 'cheikh.fall@xarala.co',
    repo_url: 'https://github.com/nosleepman1/bootcamp-management',
    date_soumission: '2026-06-29',
    statut: 'pending_review',
  },
];

export const EvaluationsGradingPage: React.FC = () => {
  const [livrables, setLivrables] = useState<LivrableEvaluation[]>(INITIAL_LIVRABLES);

  const handleGrade = (id: string, status: 'approved' | 'rejected', defaultScore: number) => {
    setLivrables((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              statut: status,
              score: defaultScore,
              feedback:
                status === 'approved'
                  ? 'Livrable validé par le formateur.'
                  : 'Des ajustements sur les tests unitaires sont requis.',
            }
          : item
      )
    );
  };

  const pendingCount = livrables.filter((l) => l.statut === 'pending_review').length;
  const approvedCount = livrables.filter((l) => l.statut === 'approved').length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Évaluations & Correction des Livrables
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Revue de code, notation sur 100 et validation des projets soumis par les apprenants.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Livrables Soumis"
          value={livrables.length}
          subtitle="Dépôts Git reçus"
          icon={FileCheck2}
        />
        <StatCard
          title="En Attente de Correction"
          value={pendingCount}
          subtitle="À évaluer par les formateurs"
          icon={Clock}
        />
        <StatCard
          title="Projets Validés"
          value={approvedCount}
          subtitle="Score >= 70/100"
          icon={Star}
        />
      </div>

      <div className="grid grid-cols-1 gap-4">
        {livrables.map((livrable) => (
          <div
            key={livrable.id}
            className="p-5 rounded-2xl bg-white dark:bg-[#1f1f38] border border-slate-200/80 dark:border-white/10 shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4"
          >
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="font-extrabold text-base text-slate-900 dark:text-white">
                  {livrable.projet_nom}
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300 font-semibold">
                  {livrable.cohorte_nom}
                </span>
                {livrable.statut === 'approved' && (
                  <span className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold">
                    <CheckCircle2 className="size-3.5" />
                    Validé ({livrable.score}/100)
                  </span>
                )}
                {livrable.statut === 'rejected' && (
                  <span className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 font-bold">
                    <XCircle className="size-3.5" />
                    À retravailler ({livrable.score}/100)
                  </span>
                )}
                {livrable.statut === 'pending_review' && (
                  <span className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold">
                    <Clock className="size-3.5" />
                    En attente de revue
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                Soumis par <strong className="text-slate-800 dark:text-slate-200">{livrable.apprenant_nom}</strong> ({livrable.apprenant_email}) le {livrable.date_soumission}
              </p>

              <div className="flex items-center gap-4 pt-1">
                <a
                  href={livrable.repo_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF6B0B] hover:underline"
                >
                  <GitBranch className="size-3.5" />
                  Code Source GitHub
                  <ExternalLink className="size-3" />
                </a>
              </div>

              {livrable.feedback && (
                <p className="text-xs italic text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-white/5 px-3 py-2 rounded-xl mt-2">
                  « {livrable.feedback} »
                </p>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Button
                size="sm"
                onClick={() => handleGrade(livrable.id, 'approved', 90)}
                className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl"
              >
                <CheckCircle2 className="size-3.5 mr-1.5" />
                Valider (90/100)
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleGrade(livrable.id, 'rejected', 55)}
                className="border-rose-300 text-rose-600 hover:bg-rose-50 dark:border-rose-500/30 dark:text-rose-400 text-xs font-semibold rounded-xl"
              >
                <XCircle className="size-3.5 mr-1.5" />
                Demander révision
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
