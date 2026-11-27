import { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

export type ButtonVariant = 'primary' | 'secondary' | 'azure' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = BaseProps & {
  to: string;
  href?: never;
};

type AnchorButtonProps = BaseProps & {
  href: string;
  to?: never;
  external?: boolean;
};

type NativeButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never;
    href?: never;
  };

export type ButtonProps = LinkButtonProps | AnchorButtonProps | NativeButtonProps;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-ms-yellow text-ink hover:bg-[#e5a600] border border-[#d99d00] font-semibold',
  secondary:
    'bg-white text-navy hover:bg-light-blue border border-white/80 font-semibold',
  azure:
    'bg-azure text-white hover:bg-[#1063a1] border border-azure font-semibold',
  outline:
    'bg-white text-navy hover:bg-light-blue/60 border border-[#cbd5e1] font-semibold',
  ghost:
    'bg-transparent text-azure hover:bg-light-blue/50 border border-transparent font-semibold',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm sm:text-base',
  lg: 'px-6 py-3 text-base',
};

const baseClasses =
  'inline-flex items-center justify-center gap-2 rounded-btn transition-all duration-150 active:translate-y-px focus-visible:outline-none disabled:opacity-55 disabled:cursor-not-allowed whitespace-nowrap';

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', className = '', children } = props;
  const combined = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} className={combined}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    const isExternal = props.external ?? props.href.startsWith('http');
    return (
      <a
        href={props.href}
        className={combined}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, ...rest } = props;
  return (
    <button className={combined} {...rest}>
      {children}
    </button>
  );
}
