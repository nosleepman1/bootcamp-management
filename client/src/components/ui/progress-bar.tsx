import React from 'react';

export const ProgressBar: React.FC<{ value: number }> = ({ value }) => {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
      <div className={`h-full rounded-full ${clamped === 100 ? 'bg-emerald-500' : 'bg-[#FF6B0B]'}`} style={{ width: `${clamped}%` }} />
    </div>
  );
};
