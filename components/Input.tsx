import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({ label, className = '', ...props }) => {
  return (
    <div className="flex flex-col gap-2 w-full">
      {label && <label className="text-hg-muted text-sm font-medium">{label}</label>}
      <input 
        className={`bg-hg-card border border-neutral-700 text-white placeholder-neutral-500 rounded-lg px-4 py-3 focus:outline-none focus:border-hg-red focus:ring-1 focus:ring-hg-red transition-all ${className}`}
        {...props}
      />
    </div>
  );
};