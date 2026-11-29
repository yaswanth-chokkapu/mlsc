import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, Clock, History } from 'lucide-react';
import { eventsData } from '../data/events';
import { EventCategory } from '../types/content';
import { getCountdownState } from '../utils/countdown';
import { PageHeader } from '../components/layout/PageHeader';
import { PageLayout } from '../components/layout/PageLayout';
import { PageContainer } from '../components/layout/PageContainer';
import { EventCard } from '../components/events/EventCard';
import { EventFilter, EventFilterValue } from '../components/events/EventFilter';
import { EmptyState } from '../components/ui/EmptyState';
import { SectionHeading } from '../components/ui/SectionHeading';

const validFilters: EventFilterValue[] = [
  'All',
  'Inauguration',
  'Workshops',
  'Hackathons',
  'Study Jams',
  'Talks',
];

export function Events() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get('category') as EventFilterValue | null;
  const initialFilter: EventFilterValue =
    initialParam && validFilters.includes(initialParam) ? initialParam : 'All';

  const [selectedCategory, setSelectedCategory] = useState<EventFilterValue>(initialFilter);

  const handleFilterChange = (value: EventFilterValue) => {
    setSelectedCategory(value);
    if (value === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: value });
    }
  };

  const filteredEvents = useMemo(() => {
    if (selectedCategory === 'All') {
      return eventsData;
    }
    return eventsData.filter(
      (event) => event.category === (selectedCategory as EventCategory)
    );
  }, [selectedCategory]);

  // Upcoming events — chronological order (earliest first)
  const upcomingEvents = useMemo(() => {
    return filteredEvents
      .filter(
        (event) => getCountdownState(event.startDateTime, event.endDateTime).phase !== 'completed'
      )
      .sort((a, b) => new Date(a.startDateTime).getTime() - new Date(b.startDateTime).getTime());
  }, [filteredEvents]);

  // All completed / past events — chronological order (newest first)
  const pastEvents = useMemo(() => {
    return filteredEvents
      .filter(
        (event) => getCountdownState(event.startDateTime, event.endDateTime).phase === 'completed'
      )
      .sort((a, b) => new Date(b.startDateTime).getTime() - new Date(a.startDateTime).getTime());
  }, [filteredEvents]);

  // Previous Events — the most recently completed events (current term or default)
  const previousEvents = useMemo(() => {
    return pastEvents.filter(
      (event) =>
        event.period === 'previous' || event.term === 'New Term 2026–27' || !event.term
    );
  }, [pastEvents]);

  // Earlier Events — older completed events, including events from previous periods
  const earlierEvents = useMemo(() => {
    return pastEvents.filter(
      (event) => event.period === 'earlier' || (event.term && event.term !== 'New Term 2026–27')
    );
  }, [pastEvents]);

  return (
    <PageLayout
      title="Events"
      description="Explore upcoming and past events, workshops, hackathons, and study jams hosted by Microsoft Student Learn Community at VIIT."
    >
      <PageHeader
        eyebrow="02 — Events"
        title="Events"
        description="Workshops, hackathons, and community sessions at VIIT!"
        showLogo
      />

      <section className="py-10 sm:py-14 bg-warm-white">
        <PageContainer className="space-y-12">
          <div className="bg-white border border-[#dce3ec] rounded-card p-2.5 sm:p-3 shadow-subtle flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <EventFilter selected={selectedCategory} onChange={handleFilterChange} />
            <p className="text-xs sm:text-sm text-muted font-medium px-2 shrink-0">
              Showing {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'}
            </p>
          </div>

          {/* 1. Upcoming Events */}
          <div id="upcoming-events">
            <SectionHeading
              eyebrow="Scheduled"
              title="Upcoming Events"
              description="Confirmed sessions scheduled for the 2026–27 academic term."
            />

            {upcomingEvents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {upcomingEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={<Calendar className="w-6 h-6" aria-hidden="true" />}
                title={
                  selectedCategory === 'All'
                    ? 'No upcoming events scheduled right now'
                    : `No upcoming ${selectedCategory} scheduled yet`
                }
                description="Confirmed dates, venues, and RSVP links are published here as soon as organizers finalize each session."
                actionLabel={selectedCategory !== 'All' ? 'Show All Categories' : undefined}
                actionTo={selectedCategory !== 'All' ? '/events' : undefined}
              />
            )}
          </div>

          {/* 2. Previous Events — Most recently completed */}
          <div id="previous-events">
            <SectionHeading
              eyebrow="Recently Completed"
              title="Previous Events"
              description="The most recently completed sessions and milestones from our community."
            />

            {previousEvents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {previousEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={<Clock className="w-6 h-6" aria-hidden="true" />}
                title="No recently completed events"
                description="Sessions completed during the current term will appear here once wrapped up."
              />
            )}
          </div>

          {/* 3. Earlier Events — Older completed events from previous periods */}
          <div id="earlier-events">
            <SectionHeading
              eyebrow="Historical Archive"
              title="Earlier Events"
              description="Older completed events, study jams, and sessions from previous periods."
            />

            {earlierEvents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {earlierEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            ) : (
              <div className="rounded-card border border-[#dce3ec] bg-white p-6 sm:p-8 text-center max-w-2xl mx-auto shadow-subtle">
                <div className="w-10 h-10 rounded-full bg-light-blue text-azure flex items-center justify-center mx-auto mb-3">
                  <History className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-ink">No Earlier Events in Archive</h3>
                <p className="mt-1.5 text-sm text-muted leading-relaxed">
                  Historical session archives from prior tenures and earlier community periods will appear here once verified and documented.
                </p>
              </div>
            )}
          </div>
        </PageContainer>
      </section>
    </PageLayout>
  );
}
