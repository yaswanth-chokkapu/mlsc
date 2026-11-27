import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, CheckCircle2, Clock, ExternalLink, MapPin } from 'lucide-react';
import { eventsData } from '../data/events';
import { getCountdownState } from '../utils/countdown';
import { PageLayout } from '../components/layout/PageLayout';
import { PageContainer } from '../components/layout/PageContainer';
import { PageHeader } from '../components/layout/PageHeader';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { CountdownTimer } from '../components/events/CountdownTimer';
import { EventCard } from '../components/events/EventCard';
import { InaugurationPosterCard } from '../components/home/InaugurationPosterCard';

export function EventDetail() {
  const { slug } = useParams<{ slug: string }>();
  const event = eventsData.find((item) => item.slug === slug);

  if (!event) {
    return (
      <PageLayout title="Event Not Found">
        <section className="py-16 bg-warm-white">
          <PageContainer>
            <EmptyState
              title="Event not found"
              description="The event you are looking for does not exist or may have been moved."
              actionLabel="Back to All Events"
              actionTo="/events"
            />
          </PageContainer>
        </section>
      </PageLayout>
    );
  }

  const countdown = getCountdownState(event.startDateTime, event.endDateTime);
  const relatedEvents = eventsData.filter((item) => item.slug !== event.slug).slice(0, 2);

  return (
    <PageLayout title={event.title} description={event.description}>
      <PageHeader
        eyebrow={event.category}
        title={event.title}
        description={event.description}
        action={
          <Button to="/events" variant="secondary" size="sm">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All Events</span>
          </Button>
        }
      />

      <section className="py-10 sm:py-14 bg-warm-white">
        <PageContainer className="space-y-12">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link to="/events" className="text-azure hover:underline font-medium">
              Events
            </Link>{' '}
            <span aria-hidden="true">/</span>{' '}
            <span className="text-ink font-semibold">{event.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Full Uncropped Poster */}
            <div className="lg:col-span-6">
              {event.poster ? (
                <div className="bg-white border border-[#dce3ec] rounded-card p-3 shadow-subtle">
                  <img
                    src={event.poster}
                    alt={event.posterAlt ?? event.title}
                    className="w-full h-auto rounded-lg object-contain"
                  />
                </div>
              ) : (
                <InaugurationPosterCard event={event} />
              )}
            </div>

            {/* Event Metadata, Countdown, Agenda & RSVP */}
            <div className="lg:col-span-6 space-y-6">
              <Card padding="lg" className="space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  {event.term && <Badge variant="navy">{event.term}</Badge>}
                  <Badge
                    variant={
                      countdown.phase === 'live'
                        ? 'green'
                        : countdown.phase === 'completed'
                        ? 'neutral'
                        : 'yellow'
                    }
                  >
                    {countdown.phase === 'live'
                      ? 'Happening Now'
                      : countdown.phase === 'completed'
                      ? 'Event Completed'
                      : 'Upcoming Event'}
                  </Badge>
                </div>

                <CountdownTimer
                  startDateTime={event.startDateTime}
                  endDateTime={event.endDateTime}
                />

                <dl className="space-y-3 pt-2 border-t border-[#eef2f6] text-sm">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-4 h-4 text-azure shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold uppercase text-muted">Date</dt>
                      <dd className="font-semibold text-ink">{event.displayDate}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-azure shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold uppercase text-muted">Time</dt>
                      <dd className="font-semibold text-ink">{event.displayTime}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-azure shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold uppercase text-muted">Venue</dt>
                      <dd className="font-semibold text-ink">{event.venue}</dd>
                    </div>
                  </div>
                </dl>

                <div className="pt-2 border-t border-[#eef2f6]">
                  {countdown.phase === 'completed' ? (
                    <p className="text-sm font-medium text-muted">
                      This session has concluded. Registration is closed.
                    </p>
                  ) : event.registrationUrl ? (
                    <Button href={event.registrationUrl} variant="primary" size="lg" className="w-full sm:w-auto">
                      <span>Register / RSVP</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </Button>
                  ) : (
                    <div className="rounded-lg bg-light-blue/50 border border-[#bfd8f3] p-4 text-sm text-navy">
                      <p className="font-semibold">RSVP & Registration</p>
                      <p className="mt-1 text-xs sm:text-sm text-ink/85">
                        A verified RSVP link will be published here once confirmed by event
                        organizers. For membership inquiries, visit the{' '}
                        <Link to="/join" className="underline font-semibold text-azure">
                          Join page
                        </Link>
                        .
                      </p>
                    </div>
                  )}
                </div>
              </Card>

              {event.agenda && event.agenda.length > 0 && (
                <Card padding="lg">
                  <h2 className="text-lg font-bold text-ink mb-4">Session Agenda & Highlights</h2>
                  <ul className="space-y-2.5">
                    {event.agenda.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                        <CheckCircle2
                          className="w-4 h-4 text-ms-green shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              )}
            </div>
          </div>

          {relatedEvents.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-ink mb-4">Related Events</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedEvents.map((related) => (
                  <EventCard key={related.id} event={related} />
                ))}
              </div>
            </div>
          )}
        </PageContainer>
      </section>
    </PageLayout>
  );
}
