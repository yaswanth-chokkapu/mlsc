export type EventCategory =
  | 'Inauguration'
  | 'Workshops'
  | 'Hackathons'
  | 'Study Jams'
  | 'Talks';

export interface EventItem {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  category: EventCategory;
  organization?: string;
  term?: string;
  description: string;
  startDateTime: string;
  endDateTime: string;
  timezone: 'Asia/Kolkata';
  displayDate: string;
  displayTime: string;
  venue: string;
  poster?: string;
  posterAlt?: string;
  registrationUrl?: string;
  isFeatured?: boolean;
  agenda?: string[];
}

export type ProjectCategory = 'Web' | 'AI/ML' | 'Cloud' | 'App' | 'Data';

export interface ProjectItem {
  slug: string;
  title: string;
  summary: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  image?: string;
  imageAlt?: string;
  technologies: string[];
  contributors: string[];
  repositoryUrl?: string;
  demoUrl?: string;
  category: ProjectCategory;
}

export type TeamGroup =
  | 'Core Leadership'
  | 'Technical Teams'
  | 'Management Team'
  | 'Media Team';

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  department?: string;
  team: TeamGroup;
  image?: string;
  imageFit?: 'cover' | 'contain';
  imagePosition?: string;
  requiresConfirmation?: boolean;
  displayOrder: number;
  socialLinks?: {
    linkedin?: string;
    github?: string;
  };
}

export type ResourceCategory =
  | 'Web'
  | 'Azure / Cloud'
  | 'AI / ML'
  | 'Git / GitHub'
  | 'App Development';

export type ResourceLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface ResourceItem {
  id: string;
  title: string;
  category: ResourceCategory;
  level: ResourceLevel;
  summary: string;
  url: string;
  provider: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
