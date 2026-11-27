import { ReactNode } from 'react';
import { Badge } from '../ui/Badge';
import { PageContainer } from './PageContainer';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description: string;
  action?: ReactNode;
  variant?: 'default' | 'about';
}

export function PageHeader({
  eyebrow,
  title,
  description,
  action,
  variant = 'default',
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-navy text-white py-11 sm:py-14 border-b border-[#0d4d8c]">
      {/* Subtle architectural navy planes matching sub-page mockups */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 hidden md:block"
        aria-hidden="true"
      >
        <div className="absolute right-0 top-0 bottom-0 w-72 bg-[#084682]/60" />
        <div className="absolute right-24 top-0 bottom-0 w-44 bg-[#0a4f91]/45" />
      </div>

      <PageContainer className="relative z-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            {eyebrow && (
              <Badge variant="azure" className="mb-3.5 uppercase tracking-wider px-3 py-1">
                {eyebrow}
              </Badge>
            )}
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.12] text-white">
              {title}
            </h1>
            <p className="mt-3 text-base sm:text-lg text-light-blue leading-relaxed">
              {description}
            </p>
            {action && <div className="mt-5">{action}</div>}
          </div>

          {/* Geometric 4-square Microsoft-accent composition from reference mockups */}
          <div
            className="hidden md:grid grid-cols-2 gap-2 shrink-0 p-2 bg-[#08457f] border border-white/15 rounded-lg"
            aria-hidden="true"
          >
            {variant === 'about' ? (
              <>
                <span className="w-12 h-12 rounded-sm bg-ms-red" />
                <span className="w-12 h-12 rounded-sm bg-ms-green" />
                <span className="w-12 h-12 rounded-sm bg-azure" />
                <span className="w-12 h-12 rounded-sm bg-ms-yellow" />
              </>
            ) : (
              <>
                <span className="w-9 h-9 rounded-sm bg-azure/85" />
                <span className="w-9 h-9 rounded-sm bg-ms-yellow" />
                <span className="w-9 h-9 rounded-sm bg-ms-green/85" />
                <span className="w-9 h-9 rounded-sm bg-light-blue/25" />
              </>
            )}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
