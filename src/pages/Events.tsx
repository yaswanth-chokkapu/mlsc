import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar } from 'lucide-react';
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

  const upcomingEvents = filteredEvents.filter(
    (event) => getCountdownState(event.startDateTime, event.endDateTime).phase !== 'completed'
  );
  const pastEvents = filteredEvents.filter(
    (event) => getCountdownState(event.startDateTime, event.endDateTime).phase === 'completed'
  );

  return (
    <PageLayout
      title="Events"
      description="Explore upcoming and past events, workshops, hackathons, and study jams hosted by Microsoft Student Learn Community at VIIT."
    >
      <PageHeader
        eyebrow="02 — Events"
        title="Events"
        description="Workshops, hackathons, and community sessions at VIIT!"
      />

      <section className="py-10 sm:py-14 bg-warm-white">
        <PageContainer className="space-y-10">
          <div className="bg-white border border-[#dce3ec] rounded-card p-2.5 sm:p-3 shadow-subtle flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <EventFilter selected={selectedCategory} onChange={handleFilterChange} />
            <p className="text-xs sm:text-sm text-muted font-medium px-2 shrink-0">
              Showing {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'}
            </p>
          </div>

          <div>
            <SectionHeading
              eyebrow="Upcoming"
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

          {pastEvents.length > 0 && (
            <div>
              <SectionHeading
                eyebrow="Archive"
                title="Past Events"
                description="Completed sessions and milestones from our community."
              />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pastEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </div>
          )}
        </PageContainer>
      </section>
    </PageLayout>
  );
}
