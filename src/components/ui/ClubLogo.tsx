import mlscLogo from '../../assets/images/mlsc-logo1-updated.png';

interface CommunityLogoProps {
    size?: 'sm' | 'md' | 'lg';
    className?: string;
    alt?: string;
}

const sizeClasses: Record<'sm' | 'md' | 'lg', string> = {
    sm: 'w-7 h-9',
    md: 'w-9 h-11',
    lg: 'w-24 h-28 sm:w-28 sm:h-32',
};

export function CommunityLogo({ size = 'md', className = '', alt = '' }: CommunityLogoProps) {
    return (
        <img
            src={mlscLogo}
            alt={alt}
            aria-hidden={alt === '' ? true : undefined}
            className={`shrink-0 object-contain bg-transparent ${sizeClasses[size]} ${className}`}
        />
    );
}
