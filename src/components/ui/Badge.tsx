import { ReactNode } from 'react';

export type BadgeVariant =
  | 'light-blue'
  | 'navy'
  | 'azure'
  | 'yellow'
  | 'green'
  | 'red'
  | 'neutral';

interface BadgeProps {
  variant?: BadgeVariant;
  className?: string;
  children: ReactNode;
}

const badgeStyles: Record<BadgeVariant, string> = {
  'light-blue': 'bg-light-blue text-navy border border-[#bfd8f3]',
  navy: 'bg-navy text-white border border-navy',
  azure: 'bg-azure text-white border border-azure',
  yellow: 'bg-ms-yellow text-ink border border-[#e0a200]',
  green: 'bg-[#e7f3cf] text-[#2d4a00] border border-[#b9d977]',
  red: 'bg-[#fde7e1] text-[#8c270c] border border-[#f8b6a3]',
  neutral: 'bg-warm-white text-ink border border-[#dcd6ce]',
};

export function Badge({ variant = 'light-blue', className = '', children }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold tracking-wide ${badgeStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
