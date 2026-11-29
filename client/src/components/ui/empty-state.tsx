import React from 'react';

interface EmptyStateProps {
  title: string;
  description?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ title, description }) => (
  <div className="text-center py-12 px-4 rounded-2xl border border-dashed border-slate-200 dark:border-white/10">
    <p className="font-bold text-slate-900 dark:text-white">{title}</p>
    {description && <p className="text-xs text-slate-500 mt-1">{description}</p>}
  </div>
);
