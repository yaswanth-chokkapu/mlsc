import { ReactNode } from 'react';
import { FolderOpen } from 'lucide-react';
import { Card } from './Card';
import { Button } from './Button';

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: ReactNode;
  actionLabel?: string;
  actionTo?: string;
}

export function EmptyState({
  title,
  description,
  icon,
  actionLabel,
  actionTo,
}: EmptyStateProps) {
  return (
    <Card className="text-center py-10 px-6 bg-white">
      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-light-blue text-navy">
        {icon ?? <FolderOpen className="w-6 h-6" aria-hidden="true" />}
      </div>
      <h3 className="text-lg font-bold text-ink">{title}</h3>
      <p className="mt-2 max-w-md mx-auto text-sm text-muted leading-relaxed">
        {description}
      </p>
      {actionLabel && actionTo && (
        <div className="mt-5">
          <Button to={actionTo} variant="outline" size="sm">
            {actionLabel}
          </Button>
        </div>
      )}
    </Card>
  );
}
