import { TeamGroup, TeamMember } from '../types/content';

export const TEAM_GROUP_ORDER: TeamGroup[] = [
  'Core Leadership',
  'Technical Teams',
  'Management Team',
  'Media Team',
];

export const TEAM_DESCRIPTIONS: Record<TeamGroup, string> = {
  'Core Leadership':
    'Student leads guiding Community strategy, campus initiatives, and community growth.',
  'Technical Teams':
    'Power Tools, Technical, and Web Development contributors driving hands-on workshops and projects.',
  'Management Team':
    'Operations, event coordination, logistics, and community outreach.',
  'Media Team':
    'Design, photography, visual storytelling, and digital announcements.',
};

export function sortTeamMembers(members: TeamMember[]): TeamMember[] {
  return [...members].sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getTeamGridClass(count: number): string {
  if (count === 1) {
    return 'grid grid-cols-1 max-w-sm mx-auto gap-6';
  }
  if (count === 2) {
    return 'grid grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto gap-6';
  }
  if (count === 3) {
    return 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto gap-6';
  }
  return 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6';
}

export function getCompactTeamGridClass(count: number): string {
  if (count === 1) {
    return 'grid grid-cols-1 max-w-xs mx-auto gap-4';
  }
  if (count === 2) {
    return 'grid grid-cols-1 min-[360px]:grid-cols-2 max-w-xl mx-auto gap-3.5 sm:gap-5';
  }
  if (count === 3) {
    return 'grid grid-cols-1 min-[360px]:grid-cols-2 md:grid-cols-3 max-w-4xl mx-auto gap-3.5 sm:gap-5';
  }
  return 'grid grid-cols-1 min-[360px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3.5 sm:gap-4';
}

export interface HomepageTeamSection {
  title: string;
  subtitle: string;
  members: TeamMember[];
  featured?: boolean;
}

/**
 * Organizes teamData into the 5 display sections using exact team/designation
 * assignments from team.ts without mutating member records.
 */
export function buildHomepageTeamSections(members: TeamMember[]): HomepageTeamSection[] {
  const sorted = sortTeamMembers(members);

  const coreLeadership = sorted.filter((m) => m.team === 'Core Leadership');
  const technicalCore = sorted.filter(
    (m) => m.team === 'Technical Teams' && m.designation !== 'Web Development Team'
  );
  const webDevelopment = sorted.filter(
    (m) => m.team === 'Technical Teams' && m.designation === 'Web Development Team'
  );
  const management = sorted.filter((m) => m.team === 'Management Team');
  const media = sorted.filter((m) => m.team === 'Media Team');

  return [
    {
      title: 'Core Leadership',
      subtitle: TEAM_DESCRIPTIONS['Core Leadership'],
      members: coreLeadership,
      featured: true,
    },
    {
      title: 'Power Tools / Technical Team',
      subtitle: 'Power Tools and Technical team contributors leading hands-on sessions.',
      members: technicalCore,
    },
    {
      title: 'Web Development Team',
      subtitle: 'Web engineers building and maintaining Community web experiences.',
      members: webDevelopment,
    },
    {
      title: 'Management Team',
      subtitle: TEAM_DESCRIPTIONS['Management Team'],
      members: management,
    },
    {
      title: 'Media Team',
      subtitle: TEAM_DESCRIPTIONS['Media Team'],
      members: media,
    },
  ].filter((section) => section.members.length > 0);
}
