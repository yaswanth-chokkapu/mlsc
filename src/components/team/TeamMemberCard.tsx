import { useState } from 'react';
import { Github, Linkedin } from 'lucide-react';
import { TeamMember } from '../../types/content';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';

interface TeamMemberCardProps {
  member: TeamMember;
  featured?: boolean;
  compact?: boolean;
}

function getInitials(name: string, requiresConfirmation?: boolean): string {
  if (requiresConfirmation) {
    return '?';
  }
  const tokens = name
    .replace(/\./g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  if (tokens.length === 0) return 'M';
  if (tokens.length === 1) return tokens[0].slice(0, 2).toUpperCase();
  return `${tokens[0][0]}${tokens[tokens.length - 1][0]}`.toUpperCase();
}

export function TeamMemberCard({
  member,
  featured = false,
  compact = false,
}: TeamMemberCardProps) {
  const [imageError, setImageError] = useState(false);
  const showPhoto = Boolean(member.image) && !imageError;
  const initials = getInitials(member.name, member.requiresConfirmation);
  const isContained = member.imageFit === 'contain';

  return (
    <Card
      hoverable
      padding="none"
      className={`group flex flex-col text-center h-full overflow-hidden transition-all duration-200 ${
        member.requiresConfirmation
          ? 'border-dashed border-2 border-azure/70 bg-[#f6fafe]'
          : featured
          ? 'border-2 border-azure/40 shadow-card bg-white'
          : 'border-[#dce3ec] bg-white'
      }`}
    >
      {/* Consistent 4:3 framed portrait container */}
      <div className={compact ? 'p-2.5 pb-0' : 'p-3 pb-0'}>
        <div
          className={`relative w-full aspect-[4/3] rounded-md overflow-hidden border border-[#d6e2f0] flex items-center justify-center ${
            isContained
              ? 'bg-[#eef4fb]'
              : 'bg-gradient-to-b from-light-blue/55 to-[#eef5fc]'
          }`}
        >
          {showPhoto ? (
            <img
              src={member.image}
              alt={`${member.name} — ${member.designation}`}
              onError={() => setImageError(true)}
              style={
                !isContained
                  ? { objectPosition: member.imagePosition ?? '50% 20%' }
                  : undefined
              }
              className={`w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
                isContained ? 'object-contain p-1' : 'object-cover'
              }`}
              loading="lazy"
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-1.5">
              <span
                className={`rounded-full flex items-center justify-center font-bold tracking-wide select-none border ${
                  compact
                    ? 'w-14 h-14 text-lg'
                    : 'w-16 h-16 sm:w-20 sm:h-20 text-xl sm:text-2xl'
                } ${
                  member.requiresConfirmation
                    ? 'bg-white text-azure border-azure/40'
                    : 'bg-navy text-white border-[#0c4a87]'
                }`}
                aria-hidden="true"
              >
                {initials}
              </span>
            </div>
          )}
        </div>
      </div>

      <div
        className={`flex-1 flex flex-col items-center justify-between ${
          compact ? 'px-3 pt-2.5 pb-3.5' : 'px-4 pt-4 pb-5'
        }`}
      >
        <div className="space-y-1">
          <h3
            className={`font-bold text-ink leading-snug ${
              compact
                ? featured
                  ? 'text-sm sm:text-base'
                  : 'text-sm sm:text-[15px]'
                : featured
                ? 'text-lg sm:text-xl'
                : 'text-base sm:text-[17px]'
            }`}
          >
            {member.name}
          </h3>
          <p
            className={`font-semibold text-azure ${
              compact ? 'text-xs' : 'text-xs sm:text-sm'
            }`}
          >
            {member.designation}
          </p>
        </div>

        <div
          className={`w-full flex flex-wrap items-center justify-center gap-1.5 border-t border-[#eef2f6] ${
            compact ? 'mt-2.5 pt-2' : 'mt-4 pt-3'
          }`}
        >
          {member.department && <Badge variant="neutral">{member.department}</Badge>}
          {member.requiresConfirmation && (
            <Badge variant="yellow">Needs Confirmation</Badge>
          )}
          {!member.department && !member.requiresConfirmation && (
            <Badge variant="light-blue">{member.team}</Badge>
          )}
        </div>
      </div>

      {member.socialLinks && (member.socialLinks.linkedin || member.socialLinks.github) && (
        <div className="px-4 pb-4 pt-2.5 border-t border-[#eef2f6] w-full flex items-center justify-center gap-2">
          {member.socialLinks.linkedin && (
            <a
              href={member.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} LinkedIn`}
              className="w-8 h-8 rounded-full bg-navy text-white hover:bg-azure inline-flex items-center justify-center transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
          {member.socialLinks.github && (
            <a
              href={member.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} GitHub`}
              className="w-8 h-8 rounded-full bg-navy text-white hover:bg-azure inline-flex items-center justify-center transition-colors"
            >
              <Github className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      )}
    </Card>
  );
}
