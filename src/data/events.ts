import { EventItem } from '../types/content';
import inauguralPoster from '../assets/posters/inaugural-session-2026.jpg';

export const eventsData: EventItem[] = [
  {
    id: 'inaugural-session-2026',
    slug: 'inaugural-session-2026',
    title: 'Inaugural Session — Interaction with the New Team',
    subtitle: 'New Term 2026–27',
    category: 'Inauguration',
    organization: 'Microsoft Learn Student Community (VIIT)',
    term: 'New Term 2026–27',
    description:
      'Kick off the new term by meeting the newly appointed core team, exploring upcoming initiatives, and connecting with the community.',
    startDateTime: '2026-11-28T09:30:00+05:30',
    endDateTime: '2026-11-28T12:30:00+05:30',
    timezone: 'Asia/Kolkata',
    displayDate: '28 November 2026 (Saturday)',
    displayTime: '9:30 AM – 12:30 PM IST',
    venue: 'Vikram Sarabhai Hall, VIIT',
    poster: inauguralPoster,
    posterAlt:
      'Inaugural Session poster for Microsoft Learn Student Community (VIIT) — 28 November 2026, 9:30 AM to 12:30 PM at Vikram Sarabhai Hall, VIIT',
    // Set verified RSVP / registration link here once confirmed by organizers
    registrationUrl: undefined,
    isFeatured: true,
    agenda: [
      'Team Introduction',
      'Term Roadmap & Vision',
      'Open Q&A & Networking',
      'Community Onboarding',
    ],
  },
];
