import { ArrowRight, Calendar, Clock, MapPin } from 'lucide-react';
import { EventItem } from '../../types/content';
import { useReveal } from '../../hooks/useReveal';
import { CountdownTimer } from '../events/CountdownTimer';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { SectionHeading } from '../ui/SectionHeading';
import { PageContainer } from '../layout/PageContainer';
import { InaugurationPosterCard } from './InaugurationPosterCard';

interface InaugurationSpotlightProps {
  event: EventItem;
}

export function InaugurationSpotlight({ event }: InaugurationSpotlightProps) {
  const { ref, revealed } = useReveal<HTMLDivElement>();

  return (
    <section className="py-12 sm:py-16 bg-light-blue/40 border-y border-[#cddff4]">
      <PageContainer>
        <SectionHeading
          eyebrow="Featured Launch"
          title={event.title}
          description={event.description}
          actionLabel="View Event Details"
          actionTo={`/events/${event.slug}`}
        />

        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center reveal ${
            revealed ? 'revealed' : ''
          }`}
        >
          <div className="lg:col-span-6 relative">
            {/* Subtle yellow offset backing accent on bottom-right matching mockup framing */}
            <div
              className="hidden sm:block absolute -bottom-2.5 -right-2.5 inset-x-4 top-4 rounded-card bg-ms-yellow/80"
              aria-hidden="true"
            />
            <div className="relative">
              <InaugurationPosterCard event={event} posterSrc={event.poster} />
            </div>
          </div>

          <div className="lg:col-span-6">
            <Card padding="lg" className="space-y-6 border-[#d0dce8] shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="navy">{event.term ?? 'New Term 2026–27'}</Badge>
                <Badge variant="light-blue">{event.organization ?? 'MSLC VIIT'}</Badge>
              </div>

              <div>
                <h3 className="text-xl font-bold text-ink">Event Countdown & Schedule</h3>
                <p className="mt-1 text-sm text-muted">
                  Live countdown synchronized to {event.timezone}.
                </p>
              </div>

              <CountdownTimer
                startDateTime={event.startDateTime}
                endDateTime={event.endDateTime}
              />

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#eef2f6] text-sm">
                <div className="flex items-start gap-2.5">
                  <Calendar className="w-4 h-4 text-azure shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-muted">
                      Date
                    </dt>
                    <dd className="font-semibold text-ink">{event.displayDate}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-azure shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-muted">
                      Time
                    </dt>
                    <dd className="font-semibold text-ink">{event.displayTime}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 sm:col-span-2">
                  <MapPin className="w-4 h-4 text-azure shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-muted">
                      Venue
                    </dt>
                    <dd className="font-semibold text-ink">{event.venue}</dd>
                  </div>
                </div>
              </dl>

              <div className="flex flex-wrap gap-3 pt-1">
                <Button to={`/events/${event.slug}`} variant="primary" size="md" className="font-bold">
                  <span>View Event</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
                <Button to="/events" variant="outline" size="md">
                  All Events
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
