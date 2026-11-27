import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddingClasses = {
  none: '',
  sm: 'p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
};

export function Card({
  children,
  className = '',
  hoverable = false,
  padding = 'md',
}: CardProps) {
  return (
    <div
      className={`bg-white border border-[#dce3ec] rounded-card shadow-subtle ${
        hoverable
          ? 'transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-card hover:border-[#c3d2e3]'
          : ''
      } ${paddingClasses[padding]} ${className}`}
    >
      {children}
    </div>
  );
}
