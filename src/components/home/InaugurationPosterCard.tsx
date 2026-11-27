import { Calendar, Clock, Code2, HelpCircle, MapPin, Users } from 'lucide-react';
import { EventItem } from '../../types/content';
import { Badge } from '../ui/Badge';

interface InaugurationPosterCardProps {
  event: EventItem;
  posterSrc?: string;
}

const highlightIcons = [Users, Code2, HelpCircle, Users];

export function InaugurationPosterCard({ event, posterSrc }: InaugurationPosterCardProps) {
  if (posterSrc) {
    return (
      <div className="bg-white border border-[#dce3ec] rounded-card p-3 shadow-subtle">
        <img
          src={posterSrc}
          alt={event.posterAlt ?? event.title}
          className="w-full h-auto rounded-lg object-contain"
        />
      </div>
    );
  }

  return (
    <div
      className="bg-white border border-[#bfd8f3] rounded-card overflow-hidden shadow-card"
      aria-label="Inaugural Session Official Event Poster Summary"
    >
      {/* Top organization header */}
      <div className="bg-white px-5 py-4 border-b border-[#e5ebf2] flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
            Organized by
          </p>
          <p className="text-sm font-bold text-navy">
            {event.organization ?? 'Microsoft Learn Student Community (VIIT)'}
          </p>
        </div>
        <Badge variant="light-blue">VIIT • Visakhapatnam</Badge>
      </div>

      {/* Main blue-white poster body */}
      <div className="bg-[#f3f8fe] p-5 sm:p-6">
        {event.term && (
          <Badge variant="navy" className="mb-3 uppercase">
            {event.term}
          </Badge>
        )}

        <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-navy leading-tight">
          INAUGURAL SESSION
        </h3>
        <p className="mt-1 text-base font-bold text-azure">
          Interaction with the New Team
        </p>

        <p className="mt-3 text-xs sm:text-sm text-ink/90 leading-relaxed">
          {event.description}
        </p>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
          <div className="space-y-2.5 text-xs sm:text-sm text-ink bg-white rounded-lg border border-[#dce3ec] p-3.5">
            <div className="flex items-start gap-2">
              <Calendar className="w-4 h-4 text-azure shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="font-bold block text-navy">DATE</span>
                <span>{event.displayDate}</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Clock className="w-4 h-4 text-azure shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="font-bold block text-navy">TIME</span>
                <span>{event.displayTime}</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-azure shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="font-bold block text-navy">VENUE</span>
                <span>{event.venue}</span>
              </div>
            </div>
          </div>

          {event.agenda && event.agenda.length > 0 && (
            <div className="bg-white rounded-lg border border-[#dce3ec] p-3.5">
              <p className="text-xs font-bold uppercase tracking-wider text-white bg-navy rounded px-2.5 py-1 inline-block mb-2.5">
                Session Highlights
              </p>
              <ul className="space-y-2">
                {event.agenda.map((item, index) => {
                  const Icon = highlightIcons[index % highlightIcons.length];
                  return (
                    <li key={item} className="flex items-center gap-2 text-xs sm:text-sm font-medium text-ink">
                      <Icon className="w-4 h-4 text-azure shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
