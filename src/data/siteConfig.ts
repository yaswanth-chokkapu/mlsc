export interface NavLinkItem {
  label: string;
  to: string;
}

export interface SocialLinkItem {
  label: string;
  url: string;
}

export const siteConfig = {
  CommunityName: 'Microsoft Student Learn Community',
  clubName: 'Microsoft Student Learn Community',
  shortName: 'MSLC VIIT',
  organizationLine: 'Microsoft Learn Student Community (VIIT)',
  institution: "Vignan's Institute of Information Technology (Autonomous)",
  location: 'Duvvada, Visakhapatnam, Andhra Pradesh',
  term: 'New Term 2026–27',
  description:
    'A student community at VIIT for exploring Microsoft technologies, building real-world solutions, and growing together through hands-on learning.',
  // Configurable verified external registration URL (leave empty until confirmed by Community leads)
  registrationUrl: '',
  // Official community WhatsApp invite link and scanner
  communityInviteUrl: 'https://chat.whatsapp.com/EceqUfUjh1R9hz247BhF22',
  whatsappGroupName: 'MLSC VIIT 25-29',
  // Official club email
  officialEmail: 'mlscviit@gmail.com',
  socialLinks: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/company/mlsc-viit-28/' },
    { label: 'Instagram', url: 'https://www.instagram.com/mlscviit/' },
    { label: 'YouTube', url: 'https://www.youtube.com/@MLSCVIIT' },
    { label: 'WhatsApp Community', url: 'https://chat.whatsapp.com/EceqUfUjh1R9hz247BhF22' },
  ] as SocialLinkItem[],
  primaryNav: [
    { label: 'About', to: '/about' },
    { label: 'Events', to: '/events' },
    { label: 'Team', to: '/team' },
    { label: 'Resources', to: '/resources' },
    { label: 'Contact', to: '/contact' },
  ] as NavLinkItem[],
  footerQuickLinks: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Events', to: '/events' },
    { label: 'Team', to: '/team' },
    { label: 'Join Community', to: '/join' },
    { label: 'Resources', to: '/resources' },
    { label: 'Contact', to: '/contact' },
  ] as NavLinkItem[],
};
