interface MicrosoftMarkProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function MicrosoftMark({ size = 'md', className = '' }: MicrosoftMarkProps) {
  const dimension =
    size === 'sm' ? 'w-5 h-5 gap-0.5' : size === 'lg' ? 'w-10 h-10 gap-1' : 'w-7 h-7 gap-0.5';

  return (
    <span
      className={`inline-grid grid-cols-2 shrink-0 ${dimension} ${className}`}
      aria-hidden="true"
    >
      <span className="bg-ms-red rounded-[1px]" />
      <span className="bg-ms-green rounded-[1px]" />
      <span className="bg-azure rounded-[1px]" />
      <span className="bg-ms-yellow rounded-[1px]" />
    </span>
  );
}
