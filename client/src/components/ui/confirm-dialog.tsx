import React from 'react';
import { Button } from './button';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({ open, title, onConfirm, onCancel }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white dark:bg-[#1f1f38] rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-xl">
        <h3 className="font-bold text-slate-900 dark:text-white">{title}</h3>
        <div className="flex justify-end gap-2">
          <Button variant="outline" size="sm" onClick={onCancel}>Annuler</Button>
          <Button size="sm" onClick={onConfirm} className="bg-[#FF6B0B] text-white">Confirmer</Button>
        </div>
      </div>
    </div>
  );
};
