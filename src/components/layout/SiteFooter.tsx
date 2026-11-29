import { Link } from 'react-router-dom';
import { ExternalLink, Instagram, Linkedin, Mail, MapPin, MessageCircle, Youtube } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { CommunityLogo } from '../ui/CommunityLogo';
import { PageContainer } from './PageContainer';

function getFooterSocialIcon(label: string) {
  const normalized = label.toLowerCase();
  if (normalized.includes('linkedin')) {
    return <Linkedin className="w-3.5 h-3.5 text-ms-yellow shrink-0" aria-hidden="true" />;
  }
  if (normalized.includes('instagram')) {
    return <Instagram className="w-3.5 h-3.5 text-ms-yellow shrink-0" aria-hidden="true" />;
  }
  if (normalized.includes('youtube')) {
    return <Youtube className="w-3.5 h-3.5 text-ms-yellow shrink-0" aria-hidden="true" />;
  }
  if (normalized.includes('whatsapp')) {
    return <MessageCircle className="w-3.5 h-3.5 text-ms-yellow shrink-0" aria-hidden="true" />;
  }
  return <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
}

export function SiteFooter() {
  return (
    <footer className="bg-[#05315d] text-white border-t border-[#0f5294]">
      <PageContainer className="py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-2 space-y-3">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <CommunityLogo size="md" />
              <div>
                <p className="text-base font-bold text-white">{siteConfig.CommunityName}</p>
                <p className="text-xs text-light-blue">{siteConfig.organizationLine}</p>
              </div>
            </Link>
            <p className="text-sm text-light-blue/90 max-w-md leading-relaxed">
              {siteConfig.description}
            </p>
            <p className="inline-flex items-start gap-2 text-xs text-light-blue/90">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-ms-yellow" aria-hidden="true" />
              <span>
                {siteConfig.institution}, {siteConfig.location}
              </span>
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-ms-yellow mb-3">
              Quick Links
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {siteConfig.footerQuickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-light-blue hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-ms-yellow mb-3">
              Connect
            </h2>
            <div className="space-y-2.5 text-sm text-light-blue">
              {siteConfig.officialEmail ? (
                <a
                  href={`mailto:${siteConfig.officialEmail}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 shrink-0 text-ms-yellow" aria-hidden="true" />
                  <span>{siteConfig.officialEmail}</span>
                </a>
              ) : (
                <p className="text-xs text-light-blue/85 leading-relaxed">
                  Official email and social handles will be published once confirmed by Community
                  leadership. See the{' '}
                  <Link to="/contact" className="underline text-ms-yellow hover:text-white">
                    Contact page
                  </Link>
                  .
                </p>
              )}

              {siteConfig.socialLinks.length > 0 && (
                <ul className="space-y-2 pt-1">
                  {siteConfig.socialLinks.map((social) => (
                    <li key={social.url}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 hover:text-white transition-colors"
                      >
                        {getFooterSocialIcon(social.label)}
                        <span>{social.label}</span>
                        <ExternalLink className="w-3 h-3 opacity-60" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-light-blue/85">
          <p>
            © 2026–27 {siteConfig.CommunityName} • {siteConfig.institution}
          </p>
          <p>{siteConfig.term}</p>
        </div>
      </PageContainer>
    </footer>
  );
}
