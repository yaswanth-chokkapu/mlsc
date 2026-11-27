import { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export type ActivityTone = 'blue' | 'yellow' | 'green' | 'red';

interface ActivityCardProps {
  title: string;
  subtitle: string;
  icon: ReactNode;
  tone: ActivityTone;
  to: string;
}

const toneClasses: Record<
  ActivityTone,
  {
    container: string;
    iconBox: string;
    title: string;
    subtitle: string;
    arrowBtn: string;
  }
> = {
  blue: {
    container: 'bg-azure border-[#1063a1]',
    iconBox: 'bg-white/20 text-white border-white/25',
    title: 'text-white',
    subtitle: 'text-light-blue',
    arrowBtn: 'bg-white/20 text-white border-white/30 group-hover:bg-white group-hover:text-navy',
  },
  yellow: {
    container: 'bg-ms-yellow border-[#dca000]',
    iconBox: 'bg-ink/10 text-ink border-ink/15',
    title: 'text-ink',
    subtitle: 'text-ink/85',
    arrowBtn: 'bg-ink/10 text-ink border-ink/20 group-hover:bg-ink group-hover:text-white',
  },
  green: {
    container: 'bg-ms-green border-[#6ea300]',
    iconBox: 'bg-ink/10 text-ink border-ink/15',
    title: 'text-ink',
    subtitle: 'text-ink/85',
    arrowBtn: 'bg-ink/10 text-ink border-ink/20 group-hover:bg-ink group-hover:text-white',
  },
  red: {
    container: 'bg-ms-red border-[#d63f14]',
    iconBox: 'bg-white/20 text-white border-white/25',
    title: 'text-white',
    subtitle: 'text-white/95',
    arrowBtn: 'bg-white/20 text-white border-white/35 group-hover:bg-white group-hover:text-ink',
  },
};

export function ActivityCard({
  title,
  subtitle,
  icon,
  tone,
  to,
}: ActivityCardProps) {
  const style = toneClasses[tone];

  return (
    <Link
      to={to}
      className={`group flex flex-col justify-between rounded-card border p-5 min-h-[144px] shadow-subtle transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-card ${style.container}`}
    >
      <div
        className={`w-9 h-9 rounded-md border flex items-center justify-center mb-4 ${style.iconBox}`}
      >
        {icon}
      </div>

      <div className="flex items-end justify-between gap-3">
        <div>
          <h3 className={`text-lg font-bold leading-snug ${style.title}`}>{title}</h3>
          <p className={`mt-0.5 text-xs sm:text-sm font-medium ${style.subtitle}`}>
            {subtitle}
          </p>
        </div>

        <span
          className={`w-7 h-7 rounded-full border inline-flex items-center justify-center shrink-0 transition-colors ${style.arrowBtn}`}
          aria-hidden="true"
        >
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </Link>
  );
}
