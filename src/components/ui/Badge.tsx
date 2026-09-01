import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'blue' | 'slate' | 'green' | 'outline';
  size?: 'sm' | 'md';
  className?: string;
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'blue',
  size = 'md',
  className = '',
  dot = false,
}) => {
  const baseStyles = 'inline-flex items-center font-medium rounded-full tracking-wide transition-colors';

  const variants = {
    blue: 'bg-blue-50 text-blue-700 border border-blue-200/60',
    slate: 'bg-slate-100 text-slate-700 border border-slate-200/60',
    green: 'bg-emerald-50 text-emerald-700 border border-emerald-200/60',
    outline: 'bg-white text-slate-700 border border-slate-200',
  };

  const sizes = {
    sm: 'text-[11px] px-2.5 py-0.5 gap-1.5',
    md: 'text-xs px-3 py-1 gap-1.5',
  };

  const dotColors = {
    blue: 'bg-blue-600',
    slate: 'bg-slate-500',
    green: 'bg-emerald-500',
    outline: 'bg-slate-400',
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}>
      {dot && (
        <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${dotColors[variant]}`} />
      )}
      {children}
    </span>
  );
};
