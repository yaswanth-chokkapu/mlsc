import { ArrowRight, Calendar, Code2, Laptop, Layers, Mic, Users } from 'lucide-react';
import { eventsData } from '../data/events';
import { projectsData } from '../data/projects';
import { teamData } from '../data/team';
import { getCountdownState } from '../utils/countdown';
import { buildHomepageTeamSections, getCompactTeamGridClass } from '../utils/teamGrouping';
import { useReveal } from '../hooks/useReveal';
import { PageLayout } from '../components/layout/PageLayout';
import { PageContainer } from '../components/layout/PageContainer';
import { HeroSection } from '../components/home/HeroSection';
import { TechnologyStrip } from '../components/home/TechnologyStrip';
import { ActivityCard } from '../components/home/ActivityCard';
import { InaugurationSpotlight } from '../components/home/InaugurationSpotlight';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { SectionHeading } from '../components/ui/SectionHeading';
import { EmptyState } from '../components/ui/EmptyState';
import { JoinBanner } from '../components/ui/JoinBanner';
import { EventCard } from '../components/events/EventCard';
import { ProjectCard } from '../components/projects/ProjectCard';
import { TeamMemberCard } from '../components/team/TeamMemberCard';

const activities = [
  {
    title: 'Workshops',
    subtitle: 'Hands-on learning',
    icon: <Laptop className="w-5 h-5" aria-hidden="true" />,
    tone: 'blue' as const,
    to: '/events?category=Workshops',
  },
  {
    title: 'Hackathons',
    subtitle: 'Build & compete',
    icon: <Code2 className="w-5 h-5" aria-hidden="true" />,
    tone: 'yellow' as const,
    to: '/events?category=Hackathons',
  },
  {
    title: 'Study Jams',
    subtitle: 'Learn together',
    icon: <Users className="w-5 h-5" aria-hidden="true" />,
    tone: 'green' as const,
    to: '/events?category=Study%20Jams',
  },
  {
    title: 'Tech Talks',
    subtitle: 'From industry experts',
    icon: <Mic className="w-5 h-5" aria-hidden="true" />,
    tone: 'red' as const,
    to: '/events?category=Talks',
  },
];

export function Home() {
  const inaugurationEvent =
    eventsData.find((item) => item.id === 'inaugural-session-2026') ?? eventsData[0];

  const upcomingEvents = eventsData.filter(
    (item) => getCountdownState(item.startDateTime, item.endDateTime).phase !== 'completed'
  );
  const featuredUpcoming = upcomingEvents[0] ?? inaugurationEvent;
  const secondaryUpcoming = upcomingEvents.slice(1, 4);

  const previewProjects = projectsData.slice(0, 3);
  const teamSections = buildHomepageTeamSections(teamData);
  const whatWeDoReveal = useReveal<HTMLDivElement>();
  const eventsReveal = useReveal<HTMLDivElement>();
  const projectsReveal = useReveal<HTMLDivElement>();
  const teamReveal = useReveal<HTMLDivElement>();

  return (
    <PageLayout
      title="Home"
      description="Microsoft Student Learn Club (MSLC) at VIIT, Visakhapatnam — Learn. Build. Create."
    >
      <HeroSection />
      <TechnologyStrip />

      {/* 01 — What We Do */}
      <section className="py-12 sm:py-16 bg-warm-white">
        <PageContainer>
          <SectionHeading
            eyebrow="01 — What We Do"
            title="More Than a Club."
            accentTitle="A Learning Community."
            description="Workshops, hackathons, and events to help you grow in tech."
            actionLabel="Explore All"
            actionTo="/about"
          />

          <div
            ref={whatWeDoReveal.ref}
            className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 reveal-stagger ${
              whatWeDoReveal.revealed ? 'revealed' : ''
            }`}
          >
            {activities.map((activity) => (
              <ActivityCard key={activity.title} {...activity} />
            ))}
          </div>
        </PageContainer>
      </section>

      {/* Inauguration Spotlight + Poster + Countdown */}
      {inaugurationEvent && <InaugurationSpotlight event={inaugurationEvent} />}

      {/* 02 — Upcoming Events Preview */}
      <section className="py-12 sm:py-16 bg-white border-b border-[#dce3ec]">
        <PageContainer>
          <SectionHeading
            eyebrow="02 — Upcoming Events"
            title="What's Next?"
            description="Stay updated with upcoming campus sessions, workshops, and community meetups."
            actionLabel="View Calendar"
            actionTo="/events"
          />

          <div
            ref={eventsReveal.ref}
            className={`reveal ${eventsReveal.revealed ? 'revealed' : ''}`}
          >
            {featuredUpcoming ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className={secondaryUpcoming.length > 0 ? 'lg:col-span-8' : 'lg:col-span-12'}>
                  <EventCard event={featuredUpcoming} horizontal />
                </div>

                {secondaryUpcoming.length > 0 && (
                  <div className="lg:col-span-4 space-y-3">
                    {secondaryUpcoming.map((event) => (
                      <EventCard key={event.id} event={event} compact />
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <EmptyState
                icon={<Calendar className="w-6 h-6" aria-hidden="true" />}
                title="New events will be announced soon"
                description="Our team is scheduling upcoming workshops and study jams for the 2026–27 term. Check back shortly or join the club for updates."
                actionLabel="Browse Events Page"
                actionTo="/events"
              />
            )}
          </div>
        </PageContainer>
      </section>

      {/* 03 — Projects Preview */}
      <section className="py-12 sm:py-16 bg-warm-white">
        <PageContainer>
          <SectionHeading
            eyebrow="03 — Projects"
            title="Ideas Built."
            accentTitle="Solutions Shipped."
            description="Student-built software projects showcasing practical engineering and collaboration."
            actionLabel="View Projects"
            actionTo="/projects"
          />

          <div
            ref={projectsReveal.ref}
            className={`reveal ${projectsReveal.revealed ? 'revealed' : ''}`}
          >
            {previewProjects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {previewProjects.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={<Layers className="w-6 h-6" aria-hidden="true" />}
                title="Student projects showcase launching soon"
                description="Verified club projects built by MSLC VIIT members during the 2026–27 term will be published here once approved."
                actionLabel="Explore Projects"
                actionTo="/projects"
              />
            )}
          </div>
        </PageContainer>
      </section>

      {/* 04 — Full Team Section (All 13 Members Grouped by Team, Compact Layout) */}
      <section className="py-10 sm:py-12 bg-white border-t border-[#dce3ec]">
        <PageContainer>
          <SectionHeading
            eyebrow="04 — Our Team"
            title="Meet the Team"
            description="All 13 student leaders and domain team members driving the Microsoft Student Learn Club at VIIT."
            actionLabel="Explore Team"
            actionTo="/team"
            className="mb-6"
          />

          <div
            ref={teamReveal.ref}
            className={`space-y-5 reveal ${teamReveal.revealed ? 'revealed' : ''}`}
          >
            {teamSections.map((section) => (
              <div
                key={section.title}
                className={`rounded-card border p-4 sm:p-5 ${
                  section.featured
                    ? 'bg-[#07447f] text-white border-[#0c4a87]'
                    : 'bg-warm-white/55 text-ink border-[#dce3ec]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-center gap-2.5 mb-4 text-center">
                  <h3
                    className={`text-base sm:text-lg font-bold tracking-tight ${
                      section.featured ? 'text-white' : 'text-ink'
                    }`}
                  >
                    {section.title}
                  </h3>
                  <Badge
                    variant={section.featured ? 'yellow' : 'navy'}
                    className="uppercase tracking-wider"
                  >
                    {section.members.length}{' '}
                    {section.members.length === 1 ? 'Member' : 'Members'}
                  </Badge>
                </div>

                <div className={getCompactTeamGridClass(section.members.length)}>
                  {section.members.map((member) => (
                    <TeamMemberCard
                      key={member.id}
                      member={member}
                      featured={section.featured}
                      compact
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 text-center">
            <Button to="/team" variant="azure" size="sm">
              <span>Explore Team</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        </PageContainer>
      </section>

      <JoinBanner />
    </PageLayout>
  );
}
