import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Badge } from './Badge';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  accentTitle?: string;
  description?: string;
  actionLabel?: string;
  actionTo?: string;
  dark?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  accentTitle,
  description,
  actionLabel,
  actionTo,
  dark = false,
  className = '',
}: SectionHeadingProps) {
  return (
    <div
      className={`flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8 ${className}`}
    >
      <div className="max-w-2xl">
        {eyebrow && (
          <Badge variant={dark ? 'yellow' : 'navy'} className="mb-3 uppercase tracking-wider">
            {eyebrow}
          </Badge>
        )}
        <h2
          className={`text-2xl sm:text-3xl font-bold tracking-tight leading-tight ${
            dark ? 'text-white' : 'text-ink'
          }`}
        >
          <span>{title}</span>
          {accentTitle && (
            <>
              {' '}
              <span className={`block sm:inline ${dark ? 'text-ms-yellow' : 'text-azure'}`}>
                {accentTitle}
              </span>
            </>
          )}
        </h2>
        {description && (
          <p
            className={`mt-2.5 text-sm sm:text-base leading-relaxed ${
              dark ? 'text-light-blue' : 'text-muted'
            }`}
          >
            {description}
          </p>
        )}
      </div>

      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className={`inline-flex items-center gap-1.5 text-sm font-semibold shrink-0 transition-colors ${
            dark ? 'text-ms-yellow hover:text-white' : 'text-azure hover:text-navy'
          }`}
        >
          <span>{actionLabel}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
