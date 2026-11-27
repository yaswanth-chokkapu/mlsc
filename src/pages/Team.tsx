import { useMemo, useState } from 'react';
import { Users } from 'lucide-react';
import { teamData } from '../data/team';
import { TeamMember } from '../types/content';
import {
  getTeamGridClass,
  sortTeamMembers,
  TEAM_DESCRIPTIONS,
  TEAM_GROUP_ORDER,
} from '../utils/teamGrouping';
import { PageHeader } from '../components/layout/PageHeader';
import { PageLayout } from '../components/layout/PageLayout';
import { PageContainer } from '../components/layout/PageContainer';
import { TeamMemberCard } from '../components/team/TeamMemberCard';
import { Badge } from '../components/ui/Badge';
import { JoinBanner } from '../components/ui/JoinBanner';

type GroupingMode = 'team' | 'designation';

export function Team() {
  const [groupBy, setGroupBy] = useState<GroupingMode>('team');

  const sortedMembers = useMemo(() => sortTeamMembers(teamData), []);

  const groupedByTeam = useMemo(() => {
    return TEAM_GROUP_ORDER.map((group) => ({
      heading: group,
      description: TEAM_DESCRIPTIONS[group],
      members: sortedMembers.filter((member) => member.team === group),
    })).filter((section) => section.members.length > 0);
  }, [sortedMembers]);

  const groupedByDesignation = useMemo(() => {
    const map = new Map<string, TeamMember[]>();
    for (const member of sortedMembers) {
      const key = member.designation;
      const existing = map.get(key) ?? [];
      existing.push(member);
      map.set(key, existing);
    }
    return Array.from(map.entries()).map(([heading, members]) => ({
      heading,
      description: `${members.length} ${members.length === 1 ? 'member' : 'members'}`,
      members,
    }));
  }, [sortedMembers]);

  return (
    <PageLayout
      title="Team"
      description="Meet the student leaders and domain teams of the Microsoft Student Learn Club at VIIT, Visakhapatnam."
    >
      <PageHeader
        eyebrow="05 — Our Team"
        title="Meet the Team"
        description="The builders behind the community."
        action={
          <Badge variant="yellow" className="text-xs sm:text-sm px-3 py-1.5">
            <Users className="w-4 h-4" aria-hidden="true" />
            <span>{teamData.length} Team Entries</span>
          </Badge>
        }
      />

      {/* Grouping Controls Bar */}
      <div className="bg-white border-b border-[#dce3ec] py-4">
        <PageContainer>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="text-sm text-muted">
              Organized by team divisions with clear role hierarchy.
            </p>
            <div
              role="group"
              aria-label="Group team members"
              className="inline-flex rounded-btn border border-[#dce3ec] bg-warm-white p-1 self-start"
            >
              <button
                type="button"
                onClick={() => setGroupBy('team')}
                aria-pressed={groupBy === 'team'}
                className={`px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-semibold transition-colors ${
                  groupBy === 'team'
                    ? 'bg-navy text-white'
                    : 'text-ink hover:bg-light-blue/60'
                }`}
              >
                Group by Team
              </button>
              <button
                type="button"
                onClick={() => setGroupBy('designation')}
                aria-pressed={groupBy === 'designation'}
                className={`px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-semibold transition-colors ${
                  groupBy === 'designation'
                    ? 'bg-navy text-white'
                    : 'text-ink hover:bg-light-blue/60'
                }`}
              >
                Group by Designation
              </button>
            </div>
          </div>
        </PageContainer>
      </div>

      {groupBy === 'team' ? (
        <div>
          {groupedByTeam.map((section, index) => {
            const isLeadership = section.heading === 'Core Leadership';
            const isTechnical = section.heading === 'Technical Teams';
            const isDarkBand = isLeadership || section.heading === 'Management Team';

            const webDevMembers = isTechnical
              ? section.members.filter((m) => m.designation === 'Web Development Team')
              : [];
            const coreTechMembers = isTechnical
              ? section.members.filter((m) => m.designation !== 'Web Development Team')
              : [];

            return (
              <section
                key={section.heading}
                aria-labelledby={`team-section-${index}`}
                className={`py-12 sm:py-16 border-b ${
                  isDarkBand
                    ? 'bg-[#07447f] text-white border-[#0f5497]'
                    : section.heading === 'Media Team'
                    ? 'bg-white text-ink border-[#dce3ec]'
                    : 'bg-warm-white text-ink border-[#e2ddd6]'
                }`}
              >
                <PageContainer className="space-y-8">
                  <div className="text-center max-w-2xl mx-auto">
                    <Badge
                      variant={isDarkBand ? 'yellow' : 'navy'}
                      className="mb-3 uppercase tracking-wider"
                    >
                      {section.members.length}{' '}
                      {section.members.length === 1 ? 'Entry' : 'Members'}
                    </Badge>
                    <h2
                      id={`team-section-${index}`}
                      className={`text-2xl sm:text-3xl font-bold tracking-tight ${
                        isDarkBand ? 'text-white' : 'text-ink'
                      }`}
                    >
                      {section.heading}
                    </h2>
                    <p
                      className={`mt-2 text-sm sm:text-base ${
                        isDarkBand ? 'text-light-blue' : 'text-muted'
                      }`}
                    >
                      {section.description}
                    </p>
                  </div>

                  {isTechnical ? (
                    <div className="space-y-10">
                      <div className="space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-navy text-center">
                          Power Tools &amp; Technical Team
                        </h3>
                        <div className={getTeamGridClass(coreTechMembers.length)}>
                          {coreTechMembers.map((member) => (
                            <TeamMemberCard key={member.id} member={member} />
                          ))}
                        </div>
                      </div>

                      <div className="pt-8 border-t border-[#dcd6ce] space-y-4">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-navy text-center">
                          Web Development Team
                        </h3>
                        <div className={getTeamGridClass(webDevMembers.length)}>
                          {webDevMembers.map((member) => (
                            <TeamMemberCard key={member.id} member={member} />
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className={getTeamGridClass(section.members.length)}>
                      {section.members.map((member) => (
                        <TeamMemberCard
                          key={member.id}
                          member={member}
                          featured={isLeadership}
                        />
                      ))}
                    </div>
                  )}
                </PageContainer>
              </section>
            );
          })}
        </div>
      ) : (
        <section className="py-12 sm:py-16 bg-[#07447f] text-white">
          <PageContainer className="space-y-12">
            {groupedByDesignation.map((section) => (
              <div key={section.heading} className="space-y-6">
                <div className="border-b border-white/15 pb-3 text-center max-w-xl mx-auto">
                  <h2 className="text-2xl font-bold text-white">{section.heading}</h2>
                  <p className="mt-1 text-sm text-light-blue">{section.description}</p>
                </div>

                <div className={getTeamGridClass(section.members.length)}>
                  {section.members.map((member) => (
                    <TeamMemberCard key={member.id} member={member} />
                  ))}
                </div>
              </div>
            ))}
          </PageContainer>
        </section>
      )}

      <JoinBanner />
    </PageLayout>
  );
}
