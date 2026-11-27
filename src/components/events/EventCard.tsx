import { ArrowRight, Calendar, Clock, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EventItem } from '../../types/content';
import { getCountdownState } from '../../utils/countdown';
import { Badge, BadgeVariant } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

interface EventCardProps {
  event: EventItem;
  compact?: boolean;
  horizontal?: boolean;
}

const categoryBadgeVariant: Record<EventItem['category'], BadgeVariant> = {
  Inauguration: 'navy',
  Workshops: 'light-blue',
  Hackathons: 'yellow',
  'Study Jams': 'green',
  Talks: 'red',
};

export function EventCard({
  event,
  compact = false,
  horizontal = false,
}: EventCardProps) {
  const status = getCountdownState(event.startDateTime, event.endDateTime);

  if (compact) {
    return (
      <Link
        to={`/events/${event.slug}`}
        className="group flex items-center justify-between gap-4 bg-white border border-[#dce3ec] rounded-card p-4 hover:border-azure hover:shadow-card transition-all"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <Badge variant={categoryBadgeVariant[event.category]}>{event.category}</Badge>
            <span className="text-xs font-medium text-muted">{event.displayDate}</span>
          </div>
          <h3 className="font-bold text-ink group-hover:text-azure transition-colors truncate">
            {event.title}
          </h3>
          <p className="text-xs text-muted mt-0.5 truncate">{event.venue}</p>
        </div>
        <ArrowRight
          className="w-4 h-4 text-azure shrink-0 group-hover:translate-x-0.5 transition-transform"
          aria-hidden="true"
        />
      </Link>
    );
  }

  if (horizontal) {
    return (
      <Card hoverable padding="sm" className="p-4 sm:p-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          {event.poster && (
            <div className="md:col-span-5 rounded-lg overflow-hidden border border-[#dce3ec] bg-[#f8fafc]">
              <img
                src={event.poster}
                alt={event.posterAlt ?? event.title}
                className="w-full h-48 sm:h-52 object-contain bg-white"
                loading="lazy"
              />
            </div>
          )}

          <div
            className={`${
              event.poster ? 'md:col-span-7' : 'md:col-span-12'
            } flex flex-col justify-between gap-4`}
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <Badge variant="light-blue">{event.displayDate}</Badge>
                <Badge variant={categoryBadgeVariant[event.category]}>{event.category}</Badge>
                <Badge
                  variant={
                    status.phase === 'live'
                      ? 'green'
                      : status.phase === 'completed'
                      ? 'neutral'
                      : 'yellow'
                  }
                >
                  {status.phase === 'live'
                    ? 'Happening Now'
                    : status.phase === 'completed'
                    ? 'Completed'
                    : 'Upcoming'}
                </Badge>
              </div>

              <h3 className="text-xl font-bold text-ink leading-snug">{event.title}</h3>
              <p className="mt-1.5 text-sm text-muted leading-relaxed">{event.description}</p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-3 border-t border-[#eef2f6]">
              <dl className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs sm:text-sm text-ink">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-azure shrink-0" aria-hidden="true" />
                  <dt className="sr-only">Venue</dt>
                  <dd className="font-medium">{event.venue}</dd>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-azure shrink-0" aria-hidden="true" />
                  <dt className="sr-only">Time</dt>
                  <dd className="font-medium">{event.displayTime}</dd>
                </div>
              </dl>

              <div className="flex items-center gap-2.5 shrink-0">
                <Button to={`/events/${event.slug}`} variant="primary" size="sm" className="font-bold">
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
                {status.phase !== 'completed' && event.registrationUrl && (
                  <Button href={event.registrationUrl} variant="outline" size="sm">
                    RSVP
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card hoverable padding="sm" className="flex flex-col h-full p-4 sm:p-5">
      {event.poster && (
        <div className="mb-4 rounded-lg overflow-hidden border border-[#dce3ec] bg-[#f8fafc]">
          <img
            src={event.poster}
            alt={event.posterAlt ?? event.title}
            className="w-full h-48 object-contain bg-white"
            loading="lazy"
          />
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <Badge variant="light-blue">{event.displayDate}</Badge>
        <Badge
          variant={
            status.phase === 'live'
              ? 'green'
              : status.phase === 'completed'
              ? 'neutral'
              : 'yellow'
          }
        >
          {status.phase === 'live'
            ? 'Happening Now'
            : status.phase === 'completed'
            ? 'Completed'
            : 'Upcoming'}
        </Badge>
      </div>

      <h3 className="text-lg sm:text-xl font-bold text-ink leading-snug">{event.title}</h3>

      <p className="mt-2 text-sm text-muted leading-relaxed flex-1">{event.description}</p>

      <div className="mt-5 pt-3.5 border-t border-[#eef2f6] flex flex-col min-[420px]:flex-row min-[420px]:items-end justify-between gap-3">
        <dl className="space-y-1 text-xs text-ink min-w-0">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-azure shrink-0" aria-hidden="true" />
            <dt className="sr-only">Time</dt>
            <dd className="truncate">{event.displayTime}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-azure shrink-0" aria-hidden="true" />
            <dt className="sr-only">Venue</dt>
            <dd className="truncate">{event.venue}</dd>
          </div>
        </dl>

        <div className="flex items-center gap-2 shrink-0 self-start min-[420px]:self-auto">
          {status.phase !== 'completed' && event.registrationUrl && (
            <Button href={event.registrationUrl} variant="primary" size="sm">
              RSVP
            </Button>
          )}
          <Link
            to={`/events/${event.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-navy text-white hover:bg-azure px-3 py-1.5 text-xs font-semibold transition-colors"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Card>
  );
}
