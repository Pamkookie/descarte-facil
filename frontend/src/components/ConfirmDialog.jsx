'use client';
import { AlertTriangle } from 'lucide-react';

export default function ConfirmDialog({ isOpen, onClose, onConfirm, title, message }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
        <div className="flex flex-col items-center text-center gap-4">
          <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center">
            <AlertTriangle className="w-7 h-7 text-red-600" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">{title}</h3>
            <p className="text-gray-500 text-sm mt-1">{message}</p>
          </div>
          <div className="flex gap-3 w-full">
            <button onClick={onClose} className="flex-1 btn-secondary justify-center">Cancelar</button>
            <button onClick={onConfirm} className="flex-1 btn-danger justify-center">Excluir</button>
          </div>
        </div>
      </div>
    </div>
  );
}
