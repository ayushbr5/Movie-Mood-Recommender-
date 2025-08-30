import React from 'react';
import { AlertCircle } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => {
  return (
    <div className="bg-red-900/50 border border-red-600 rounded-xl p-4 flex items-center gap-3 mb-6">
      <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0" />
      <p className="text-red-200">{message}</p>
    </div>
  );
};