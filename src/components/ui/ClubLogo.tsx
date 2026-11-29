import mlscLogo from '../../assets/images/mlsc-logo1-updated.png';

export interface ClubLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  alt?: string;
  shieldOnly?: boolean;
}

const sizeConfig: Record<'sm' | 'md' | 'lg', { container: string; img: string }> = {
  sm: {
    container: 'w-7 h-8',
    img: 'w-7 h-9',
  },
  md: {
    container: 'w-9 h-10',
    img: 'w-9 h-11',
  },
  lg: {
    container: 'w-24 h-[100px] sm:w-28 sm:h-[116px]',
    img: 'w-24 h-28 sm:w-28 sm:h-32',
  },
};

export function ClubLogo({
  size = 'md',
  className = '',
  alt = '',
  shieldOnly = true,
}: ClubLogoProps) {
  const config = sizeConfig[size];

  if (shieldOnly) {
    return (
      <div
        className={`overflow-hidden shrink-0 flex items-start justify-center ${config.container} ${className}`}
        aria-hidden={alt === '' ? true : undefined}
      >
        <img
          src={mlscLogo}
          alt={alt}
          aria-hidden={alt === '' ? true : undefined}
          className={`shrink-0 object-contain object-top bg-transparent ${config.img}`}
          style={{ clipPath: 'inset(0 0 9.5% 0)' }}
        />
      </div>
    );
  }

  return (
    <img
      src={mlscLogo}
      alt={alt}
      aria-hidden={alt === '' ? true : undefined}
      className={`shrink-0 object-contain bg-transparent ${config.img} ${className}`}
    />
  );
}

export const CommunityLogo = ClubLogo;
