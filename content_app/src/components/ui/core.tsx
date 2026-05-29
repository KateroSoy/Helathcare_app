import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false,
  className,
  ...props 
}) => {
  const variants = {
    primary: 'bg-medical-maroon text-white hover:bg-opacity-90 shadow-sm',
    secondary: 'bg-soft-pink text-medical-maroon hover:bg-opacity-80 shadow-sm',
    outline: 'border-2 border-medical-maroon text-medical-maroon hover:bg-medical-maroon hover:text-white',
    ghost: 'text-medical-maroon hover:bg-soft-pink/50',
    danger: 'bg-red-500 text-white hover:bg-red-600',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base font-medium',
    lg: 'px-8 py-4 text-lg font-semibold',
  };

  return (
    <button 
      className={cn(
        'inline-flex items-center justify-center rounded-2xl transition-all active:scale-[0.98] disabled:opacity-50 disabled:active:scale-100',
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export const Card: React.FC<{ children: React.ReactNode; className?: string; onClick?: () => void }> = ({ children, className, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={cn(
        'bg-white border border-border-soft rounded-2xl p-6 shadow-sm',
        onClick && 'cursor-pointer hover:border-medical-maroon transition-colors',
        className
      )}
    >
      {children}
    </div>
  );
};

export const ProgressBar: React.FC<{ progress: number }> = ({ progress }) => {
  return (
    <div className="w-full bg-border-soft h-1.5 rounded-full overflow-hidden">
      <div 
        className="bg-medical-maroon h-full transition-all duration-500 ease-out" 
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

export const TrustBadge: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="inline-flex items-center px-3 py-1 bg-surface border border-border-soft rounded-full text-xs font-medium text-medical-maroon uppercase tracking-wider">
      {children}
    </div>
  );
};
