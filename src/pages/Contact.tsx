import {
  ExternalLink,
  Handshake,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Share2,
  Youtube,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import qrScannerImg from '../assets/images/mlsc-whatsapp-qr.png';
import { siteConfig } from '../data/siteConfig';
import { faqData } from '../data/faq';
import { PageHeader } from '../components/layout/PageHeader';
import { PageLayout } from '../components/layout/PageLayout';
import { PageContainer } from '../components/layout/PageContainer';
import { Card } from '../components/ui/Card';
import { FAQAccordion } from '../components/ui/FAQAccordion';
import { SectionHeading } from '../components/ui/SectionHeading';

function getSocialIcon(label: string) {
  const normalized = label.toLowerCase();
  if (normalized.includes('linkedin')) {
    return <Linkedin className="w-4 h-4 text-[#0077B5] shrink-0" aria-hidden="true" />;
  }
  if (normalized.includes('instagram')) {
    return <Instagram className="w-4 h-4 text-[#E4405F] shrink-0" aria-hidden="true" />;
  }
  if (normalized.includes('youtube')) {
    return <Youtube className="w-4 h-4 text-[#FF0000] shrink-0" aria-hidden="true" />;
  }
  if (normalized.includes('whatsapp')) {
    return <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" aria-hidden="true" />;
  }
  return <Share2 className="w-4 h-4 text-azure shrink-0" aria-hidden="true" />;
}

export function Contact() {
  return (
    <PageLayout
      title="Contact"
      description="Official contact email, social channels, WhatsApp community, campus location, and collaboration details for the Microsoft Student Learn Community at VIIT, Visakhapatnam."
    >
      <PageHeader
        eyebrow="Contact"
        title="Get in Touch"
        description="Connect with the Microsoft Student Learn Community at VIIT for student inquiries, speaker sessions, and campus collaborations."
        showLogo
      />

      <section className="py-12 sm:py-16 bg-warm-white">
        <PageContainer className="space-y-12">
          {/* Primary Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Official Email */}
            <Card padding="lg" className="flex flex-col justify-between hover:shadow-card transition-shadow">
              <div>
                <div className="w-11 h-11 rounded-xl bg-light-blue text-navy flex items-center justify-center mb-4">
                  <Mail className="w-5 h-5 text-azure" aria-hidden="true" />
                </div>
                <h2 className="text-xl font-bold text-ink">Official Email</h2>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  Have questions about our events, workshops, or community activities? Drop us a note anytime:
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100">
                {siteConfig.officialEmail ? (
                  <a
                    href={`mailto:${siteConfig.officialEmail}`}
                    className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-light-blue/40 hover:bg-light-blue/80 text-azure font-semibold text-sm transition-all border border-azure/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure active:translate-y-px"
                    aria-label={`Send email to ${siteConfig.officialEmail}`}
                  >
                    <Mail className="w-4 h-4 text-azure shrink-0 transition-transform group-hover:scale-110" aria-hidden="true" />
                    <span className="break-all">{siteConfig.officialEmail}</span>
                  </a>
                ) : (
                  <p className="text-sm text-muted">
                    Official Community email address is pending organizer confirmation.
                  </p>
                )}
                <p className="mt-2 text-xs text-muted">Official club inquiries & student support</p>
              </div>
            </Card>

            {/* Card 2: Social Channels */}
            <Card padding="lg" className="flex flex-col justify-between hover:shadow-card transition-shadow">
              <div>
                <div className="w-11 h-11 rounded-xl bg-light-blue text-navy flex items-center justify-center mb-4">
                  <Share2 className="w-5 h-5 text-azure" aria-hidden="true" />
                </div>
                <h2 className="text-xl font-bold text-ink">Social Channels</h2>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  Follow us for event announcements, project showcases, workshop recordings, and updates:
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100">
                <ul className="space-y-2.5">
                  {siteConfig.socialLinks.map((social) => (
                    <li key={social.url}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2.5 text-sm font-semibold text-ink hover:text-azure transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure rounded-md px-1 -mx-1"
                        aria-label={`${social.label} (opens in a new tab)`}
                      >
                        <span className="p-1 rounded bg-slate-100 group-hover:bg-light-blue/50 transition-colors">
                          {getSocialIcon(social.label)}
                        </span>
                        <span>{social.label}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-muted group-hover:text-azure transition-colors ml-auto sm:ml-0" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-muted">Official community verified channels</p>
              </div>
            </Card>

            {/* Card 3: Campus Location */}
            <Card padding="lg" className="flex flex-col justify-between hover:shadow-card transition-shadow">
              <div>
                <div className="w-11 h-11 rounded-xl bg-light-blue text-navy flex items-center justify-center mb-4">
                  <MapPin className="w-5 h-5 text-azure" aria-hidden="true" />
                </div>
                <h2 className="text-xl font-bold text-ink">Campus Location</h2>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  Join our in-person sessions, hands-on workshops, and community events on campus:
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100">
                <p className="text-sm font-semibold text-ink">{siteConfig.institution}</p>
                <p className="text-xs text-muted mt-1">{siteConfig.location}</p>
              </div>
            </Card>
          </div>

          {/* WhatsApp Community QR Code Card */}
          <Card padding="lg" className="bg-white border-2 border-[#bfd8f3] shadow-card">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-7 lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e8f5e9] text-[#1b5e20] text-xs font-bold tracking-wide">
                  <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                  <span>Official Community Group • {siteConfig.whatsappGroupName}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
                  Join the Student Community on WhatsApp
                </h2>
                <p className="text-sm sm:text-base text-muted leading-relaxed max-w-xl">
                  Connect with peer developers, domain mentors, and student leads. Scan the QR code
                  with your mobile camera or WhatsApp scanner to join {siteConfig.whatsappGroupName} instantly.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={siteConfig.communityInviteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] active:scale-[0.98]"
                    aria-label={`Join ${siteConfig.whatsappGroupName} on WhatsApp`}
                  >
                    <MessageCircle className="w-4 h-4 fill-white" aria-hidden="true" />
                    <span>Join WhatsApp Group</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="md:col-span-5 lg:col-span-4 flex justify-center">
                <div className="p-4 bg-gradient-to-b from-[#f8fafc] to-[#f1f5f9] border border-slate-200 rounded-2xl shadow-sm text-center max-w-[230px] w-full">
                  <img
                    src={qrScannerImg}
                    alt="MLSC VIIT 25-29 WhatsApp group scanner QR code"
                    className="w-full h-auto aspect-square object-contain rounded-xl shadow-inner bg-white p-1"
                  />
                  <p className="mt-2.5 text-xs font-semibold text-slate-700">
                    Scan with WhatsApp Camera
                  </p>
                  <p className="text-[11px] text-muted mt-0.5">
                    Fast & direct access to our group
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Collaborations, Speakers & Campus Events Card */}
          <Card padding="lg" className="bg-white border border-slate-200">
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#fff4d4] text-[#b45309] flex items-center justify-center shrink-0">
                <Handshake className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <h2 className="text-xl font-bold text-ink">
                  Collaborations, Speakers & Campus Events
                </h2>
                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  Interested in hosting a technical workshop, mentoring a hackathon team, or
                  collaborating with the Microsoft Student Learn Community at VIIT? Reach out through our Core
                  Leadership listed on the{' '}
                  <Link to="/team" className="text-azure font-semibold hover:underline">
                    Team page
                  </Link>{' '}
                  or email us directly at{' '}
                  <a
                    href={`mailto:${siteConfig.officialEmail}`}
                    className="text-azure font-semibold hover:underline"
                    aria-label={`Send email to ${siteConfig.officialEmail}`}
                  >
                    {siteConfig.officialEmail}
                  </a>
                  . You can also attend our upcoming{' '}
                  <Link
                    to="/events/inaugural-session-2026"
                    className="text-azure font-semibold hover:underline"
                  >
                    Inaugural Session
                  </Link>{' '}
                  at Visvesvaraya Hall, VIIT.
                </p>
              </div>
            </div>
          </Card>

          {/* FAQ Accordion */}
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
