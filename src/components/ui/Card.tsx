import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  padding?: 'sm' | 'md' | 'lg';
}

export function Card({ 
  children, 
  className, 
  padding = 'md',
  ...props 
}: CardProps) {
  const paddingStyles = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  };

  return (
    <div 
      className={cn('card-surface', paddingStyles[padding], className)}
      {...props}
    >
      {children}
    </div>
  );
}
