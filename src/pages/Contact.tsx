import { ExternalLink, Handshake, Info, Mail, MapPin, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { faqData } from '../data/faq';
import { PageHeader } from '../components/layout/PageHeader';
import { PageLayout } from '../components/layout/PageLayout';
import { PageContainer } from '../components/layout/PageContainer';
import { Card } from '../components/ui/Card';
import { FAQAccordion } from '../components/ui/FAQAccordion';
import { SectionHeading } from '../components/ui/SectionHeading';

export function Contact() {
  return (
    <PageLayout
      title="Contact"
      description="Contact details, campus location, social links, and collaboration information for the Microsoft Student Learn Community at VIIT, Visakhapatnam."
    >
      <PageHeader
        eyebrow="Contact"
        title="Get in Touch"
        description="Connect with the Microsoft Student Learn Community at VIIT for student inquiries, speaker sessions, and campus collaborations."
      />

      <section className="py-12 sm:py-16 bg-warm-white">
        <PageContainer className="space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card padding="lg">
              <div className="w-10 h-10 rounded-lg bg-light-blue text-navy flex items-center justify-center mb-4">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-bold text-ink">Official Email</h2>
              {siteConfig.officialEmail ? (
                <a
                  href={`mailto:${siteConfig.officialEmail}`}
                  className="mt-2 inline-block text-sm font-semibold text-azure hover:underline break-all"
                >
                  {siteConfig.officialEmail}
                </a>
              ) : (
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  Official Community email address is pending organizer confirmation and will be
                  published here once verified.
                </p>
              )}
            </Card>

            <Card padding="lg">
              <div className="w-10 h-10 rounded-lg bg-light-blue text-navy flex items-center justify-center mb-4">
                <Share2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-bold text-ink">Social Channels</h2>
              {siteConfig.socialLinks.length > 0 ? (
                <ul className="mt-2 space-y-2 text-sm">
                  {siteConfig.socialLinks.map((social) => (
                    <li key={social.url}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-azure hover:underline"
                      >
                        <span>{social.label}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  Verified social media handles (LinkedIn, GitHub, Instagram) will be added once
                  confirmed by the Community leadership.
                </p>
              )}
            </Card>

            <Card padding="lg">
              <div className="w-10 h-10 rounded-lg bg-light-blue text-navy flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-bold text-ink">Campus Location</h2>
              <p className="mt-2 text-sm text-ink font-medium">{siteConfig.institution}</p>
              <p className="mt-1 text-sm text-muted">{siteConfig.location}</p>
            </Card>
          </div>

          <Card padding="lg" className="bg-white">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#fff4d4] text-ink flex items-center justify-center shrink-0">
                <Handshake className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <h2 className="text-xl font-bold text-ink">
                  Collaborations, Speakers & Campus Events
                </h2>
                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  Interested in hosting a technical workshop, mentoring a hackathon team, or
                  collaborating with student Communitys at VIIT? Reach out through our Core
                  Leadership listed on the{' '}
                  <Link to="/team" className="text-azure font-semibold hover:underline">
                    Team page
                  </Link>{' '}
                  or attend our upcoming{' '}
                  <Link
                    to="/events/inaugural-session-2026"
                    className="text-azure font-semibold hover:underline"
                  >
                    Inaugural Session
                  </Link>{' '}
                  at Vikram Sarabhai Hall, VIIT.
                </p>
                {!siteConfig.officialEmail && (
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-navy bg-light-blue/60 px-3 py-1.5 rounded-md mt-2">
                    <Info className="w-3.5 h-3.5 text-azure shrink-0" aria-hidden="true" />
                    <span>
                      Official email and social handles will appear here once confirmed by Community
                      leadership.
                    </span>
                  </p>
                )}
              </div>
            </div>
          </Card>

          <div className="max-w-3xl">
            <SectionHeading
              eyebrow="Support"
              title="Common Questions"
              description="Quick answers about joining and participating in MSLC activities."
            />
            <FAQAccordion items={faqData.slice(0, 3)} />
          </div>
        </PageContainer>
      </section>
    </PageLayout>
  );
}
