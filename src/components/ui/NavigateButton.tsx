'use client';

import { useRouter } from 'next/navigation';
import { Button } from './Button';

interface NavigateButtonProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'ghost' | 'subtle';
}

export function NavigateButton({ href, children, className, variant = 'primary' }: NavigateButtonProps) {
  const router = useRouter();
  
  return (
    <Button 
      variant={variant}
      className={className}
      onClick={() => router.push(href)}
    >
      {children}
    </Button>
  );
}
