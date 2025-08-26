import React from 'react';
import { LucideIcon, icons } from 'lucide-react';
import { cn } from '@/lib/utils';

interface IconProps {
  name: keyof typeof icons;
  size?: number;
  className?: string;
}

export function Icon({ name, size = 24, className }: IconProps) {
  const LucideIcon = icons[name] as LucideIcon;
  
  if (!LucideIcon) {
    console.warn(`Icon "${name}" not found in lucide-react`);
    return null;
  }
  
  return (
    <LucideIcon 
      size={size} 
      strokeWidth={1.5}
      className={cn('text-current', className)} 
    />
  );
}
