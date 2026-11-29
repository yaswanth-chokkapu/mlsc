import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageCircle,
  QrCode,
  Smartphone,
  Sparkles,
  Users,
} from 'lucide-react';
import qrScannerImg from '../assets/images/mlsc-whatsapp-qr.png';
import { faqData } from '../data/faq';
import { siteConfig } from '../data/siteConfig';
import { PageHeader } from '../components/layout/PageHeader';
import { PageLayout } from '../components/layout/PageLayout';
import { PageContainer } from '../components/layout/PageContainer';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { FAQAccordion } from '../components/ui/FAQAccordion';
import { SectionHeading } from '../components/ui/SectionHeading';

const benefits = [
  'Participate in hands-on workshops, Azure study jams, and campus hackathons.',
  'Collaborate with student developers across Web, AI/ML, Cloud, and Power Tools.',
  'Build real-world projects for your portfolio with peer mentorship.',
  'Receive announcements on upcoming sessions and community onboarding.',
];

const steps = [
  {
    step: '01',
    title: 'Join WhatsApp Community',
    description: 'Scan the official QR code or tap the invite link below to join the active MSLC VIIT 25–29 group.',
  },
  {
    step: '02',
    title: 'Attend Onboarding',
    description: 'Join the Inaugural Session or community orientation to meet the core team.',
  },
  {
    step: '03',
    title: 'Pick a Learning Track',
    description: 'Participate in workshops, study jams, or project sprints aligned with your interests.',
  },
];

export function Join() {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.communityInviteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <PageLayout
      title="Join Community"
      description="Join the Microsoft Learn Student Community (MLSC) at VIIT, Visakhapatnam. Review eligibility, member benefits, joining steps, and FAQs."
    >
      <PageHeader
        eyebrow="Membership"
        title="Join the Microsoft Learn Student Community"
        description="Open to VIIT students across all branches and years who want to learn, build, and grow with a supportive campus developer community."
      />

      <section className="py-12 sm:py-16 bg-warm-white">
        <PageContainer className="space-y-12">
          {/* Eligibility & Benefits */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <Card padding="lg" className="lg:col-span-5 border-t-4 border-t-navy">
              <div className="w-10 h-10 rounded-lg bg-light-blue text-navy flex items-center justify-center mb-4">
                <Users className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-ink">Eligibility</h2>
              <ul className="mt-4 space-y-3 text-sm text-ink">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-ms-green shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Currently enrolled student at VIIT, Visakhapatnam.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-ms-green shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Open to all departments and academic years (beginners welcome).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-ms-green shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Willingness to learn actively, collaborate, and respect community guidelines.</span>
                </li>
              </ul>
            </Card>

            <Card padding="lg" className="lg:col-span-7 border-t-4 border-t-ms-yellow">
              <div className="w-10 h-10 rounded-lg bg-[#fff4d4] text-ink flex items-center justify-center mb-4">
                <Sparkles className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-ink">Member Benefits</h2>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-ink">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-azure shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          {/* Joining Steps */}
          <div>
            <SectionHeading
              eyebrow="How to Join"
              title="Three Simple Steps"
              description="Get started with the Microsoft Learn Student Community for the 2026–27 term."
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {steps.map((item) => (
                <Card key={item.step} padding="lg">
                  <Badge variant="navy" className="mb-3">
                    Step {item.step}
                  </Badge>
                  <h3 className="text-lg font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {item.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>

          {/* Dedicated Community Join & Scanner Card */}
          <div id="community" className="rounded-2xl bg-white border-2 border-[#bfd8f3] shadow-card overflow-hidden">
            {/* Top Color Accent Strip */}
            <div className="h-1.5 w-full grid grid-cols-4" aria-hidden="true">
              <span className="bg-ms-red" />
              <span className="bg-ms-green" />
              <span className="bg-azure" />
              <span className="bg-ms-yellow" />
            </div>

            <div className="p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left: Information, Link & CTAs */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e8f5e9] text-[#1b5e20] text-xs font-bold tracking-wide">
                    <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                    <span>Official Community Group • {siteConfig.whatsappGroupName}</span>
                  </div>

                  <div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                      Ready to join the MSLC community?
                    </h2>
                    <p className="mt-2 text-sm sm:text-base text-muted leading-relaxed">
                      Connect directly with student developers, domain leads, and mentors on our
                      official WhatsApp group. Stay up to date with workshops, hackathons, and cloud study jams.
                    </p>
                  </div>

                  {/* Device Specific Guidance */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div className="p-3.5 rounded-xl bg-light-blue/40 border border-[#cbe1f7]">
                      <p className="font-bold text-xs text-navy flex items-center gap-1.5">
                        <Smartphone className="w-3.5 h-3.5 text-azure" aria-hidden="true" />
                        <span>On Mobile</span>
                      </p>
                      <p className="mt-1 text-xs text-slate-600 leading-normal">
                        Tap the green button below to open and join WhatsApp immediately.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-light-blue/40 border border-[#cbe1f7]">
                      <p className="font-bold text-xs text-navy flex items-center gap-1.5">
                        <QrCode className="w-3.5 h-3.5 text-azure" aria-hidden="true" />
                        <span>On Desktop</span>
                      </p>
                      <p className="mt-1 text-xs text-slate-600 leading-normal">
                        Point your mobile camera or WhatsApp scanner at the QR code.
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={siteConfig.communityInviteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm shadow-md hover:shadow-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
                    >
                      <MessageCircle className="w-4 h-4 fill-white" aria-hidden="true" />
                      <span>Join WhatsApp Group</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyLink}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-slate-300 hover:border-slate-400 bg-white text-ink text-sm font-semibold hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-ms-green" aria-hidden="true" />
                          <span className="text-ms-green font-bold">Invite Link Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-muted" aria-hidden="true" />
                          <span>Copy Invite Link</span>
                        </>
                      )}
                    </button>

                    <Link
                      to="/events/inaugural-session-2026"
                      className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-azure hover:text-navy hover:underline px-2 py-2"
                    >
                      <span>Inaugural Session Details →</span>
                    </Link>
                  </div>
                </div>

                {/* Right: Scanner Card Component */}
                <div className="lg:col-span-5 flex justify-center">
                  <div className="w-full max-w-[340px] sm:max-w-[360px] p-5 sm:p-6 bg-gradient-to-b from-[#f8fafc] to-[#f1f5f9] border border-[#dce5ef] rounded-2xl shadow-card text-center">
                    <div className="p-3 bg-white rounded-2xl shadow-sm border border-slate-200">
                      <img
                        src={qrScannerImg}
                        alt="MLSC VIIT 25-29 WhatsApp group scanner QR code"
                        className="w-full h-auto object-contain rounded-xl"
                      />
                    </div>
                    <div className="mt-3.5 space-y-1">
                      <p className="text-sm font-bold text-ink">
                        {siteConfig.whatsappGroupName}
                      </p>
                      <p className="text-xs text-muted flex items-center justify-center gap-1.5">
                        <QrCode className="w-3.5 h-3.5 text-azure" aria-hidden="true" />
                        <span>Scan with camera to join group instantly</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FAQs */}
          <div className="max-w-3xl">
            <SectionHeading
              eyebrow="FAQ"
              title="Frequently Asked Questions"
              description="Common questions about joining and participating in MSLC VIIT."
            />
            <FAQAccordion items={faqData} />
          </div>
        </PageContainer>
      </section>
    </PageLayout>
  );
}
