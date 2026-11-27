import { Link } from 'react-router-dom';
import { CheckCircle2, ClipboardCheck, ExternalLink, Info, Sparkles, Users } from 'lucide-react';
import { faqData } from '../data/faq';
import { siteConfig } from '../data/siteConfig';
import { PageHeader } from '../components/layout/PageHeader';
import { PageLayout } from '../components/layout/PageLayout';
import { PageContainer } from '../components/layout/PageContainer';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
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
    title: 'Submit Registration',
    description: 'Complete the official MSLC VIIT membership registration once opened for the term.',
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
  const hasVerifiedUrl = Boolean(siteConfig.registrationUrl);

  return (
    <PageLayout
      title="Join Club"
      description="Join the Microsoft Student Learn Club (MSLC) at VIIT, Visakhapatnam. Review eligibility, member benefits, joining steps, and FAQs."
    >
      <PageHeader
        eyebrow="Membership"
        title="Join the Microsoft Student Learn Club"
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
              description="Get started with the Microsoft Student Learn Club for the 2026–27 term."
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

          {/* Registration Action */}
          <Card padding="lg" className="bg-white border-2 border-[#bfd8f3]">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="max-w-2xl space-y-2">
                <div className="inline-flex items-center gap-2 text-azure font-bold text-sm">
                  <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Club Membership Registration</span>
                </div>
                <h2 className="text-2xl font-bold text-ink">
                  Ready to join the 2026–27 community?
                </h2>
                {hasVerifiedUrl ? (
                  <p className="text-sm text-muted">
                    Use the verified registration form below to submit your student details and
                    domain interests.
                  </p>
                ) : (
                  <div className="rounded-lg bg-light-blue/50 border border-[#bfd8f3] p-4 flex items-start gap-3 text-sm text-navy">
                    <Info className="w-5 h-5 text-azure shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">Registration link pending confirmation</p>
                      <p className="mt-1 text-ink/85 leading-relaxed">
                        The official registration form link will be published here once
                        confirmed by club organizers. You can also attend the{' '}
                        <Link to="/events/inaugural-session-2026" className="underline font-semibold text-azure">
                          Inaugural Session
                        </Link>{' '}
                        for in-person community onboarding.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="shrink-0">
                {hasVerifiedUrl ? (
                  <Button href={siteConfig.registrationUrl} variant="primary" size="lg">
                    <span>Open Registration Form</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </Button>
                ) : (
                  <Button to="/events/inaugural-session-2026" variant="primary" size="lg">
                    View Inaugural Session
                  </Button>
                )}
              </div>
            </div>
          </Card>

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
