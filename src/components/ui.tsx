import React from 'react';
import { LucideIcon, Plus } from 'lucide-react';

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = ({
  className,
  ...props
}) => (
  <input
    {...props}
    className={`w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all ${className ?? ''}`}
  />
);

export const TextArea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = ({
  className,
  ...props
}) => (
  <textarea
    {...props}
    className={`w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all min-h-[100px] ${className ?? ''}`}
  />
);

interface FieldProps {
  label: string;
  className?: string;
  labelClassName?: string;
  children: React.ReactNode;
}

export const Field: React.FC<FieldProps> = ({
  label,
  className,
  labelClassName = 'mb-1',
  children,
}) => (
  <div className={className}>
    <label
      className={`block text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1 ${labelClassName}`}
    >
      {label}
    </label>
    {children}
  </div>
);

interface SectionHeaderProps {
  icon: LucideIcon;
  title: string;
  onAdd?: () => void;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ icon: Icon, title, onAdd }) => (
  <div className="flex justify-between items-center mb-6">
    <div className="flex items-center gap-3">
      <div className="bg-blue-50 p-2 rounded-lg text-blue-600">
        <Icon size={20} />
      </div>
      <h2 className="text-lg font-bold text-slate-800">{title}</h2>
    </div>
    {onAdd && (
      <button
        onClick={onAdd}
        className="flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors"
      >
        <Plus size={16} /> Add New
      </button>
    )}
  </div>
);

interface EmptyStateProps {
  message: string;
  icon?: LucideIcon;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ message, icon: Icon, className = 'py-12' }) => (
  <div
    className={`border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-slate-400 bg-slate-50/50 ${className}`}
  >
    {Icon && <Icon size={32} className="mb-3 opacity-20" />}
    <p className="text-sm font-bold">{message}</p>
  </div>
);
