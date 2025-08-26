import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: 'default' | 'orange' | 'teal' | 'blue' | 'green';
}

export function Badge({ 
  children, 
  className, 
  variant = 'default',
  ...props 
}: BadgeProps) {
  const variants = {
    default: 'bg-gray-100 text-gray-800',
    orange: 'bg-brand-orange/10 text-brand-orange',
    teal: 'bg-brand-teal/10 text-brand-teal',
    blue: 'bg-brand-blue/10 text-brand-blue',
    green: 'bg-brand-green/10 text-brand-green'
  };

  return (
    <span 
      className={cn(
        'inline-flex items-center px-3 py-1 rounded-full text-sm font-medium',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
