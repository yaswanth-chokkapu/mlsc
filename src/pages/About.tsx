import { BookOpen, Cloud, Code2, Compass, Globe, Lightbulb, Target, Users } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { PageLayout } from '../components/layout/PageLayout';
import { PageContainer } from '../components/layout/PageContainer';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { SectionHeading } from '../components/ui/SectionHeading';
import { JoinBanner } from '../components/ui/JoinBanner';

const learningDomains = [
  {
    name: 'Cloud & Microsoft Azure',
    description: 'Cloud fundamentals, static web hosting, serverless APIs, and deployment workflows.',
    icon: <Cloud className="w-5 h-5 text-azure" aria-hidden="true" />,
  },
  {
    name: 'Artificial Intelligence & Data',
    description: 'Foundational machine learning, generative AI concepts, and data science workflows.',
    icon: <Lightbulb className="w-5 h-5 text-azure" aria-hidden="true" />,
  },
  {
    name: 'Web & App Development',
    description: 'Modern frontend engineering with React, TypeScript, .NET, and cross-platform tools.',
    icon: <Globe className="w-5 h-5 text-azure" aria-hidden="true" />,
  },
  {
    name: 'Developer Tools & Open Source',
    description: 'Git, GitHub collaboration, VS Code productivity, Power Platform, and open-source culture.',
    icon: <Code2 className="w-5 h-5 text-azure" aria-hidden="true" />,
  },
];

const communityBenefits = [
  'Peer-led technical workshops and structured study jams across skill levels.',
  'Collaborative project teams to apply classroom theory to real campus and community problems.',
  'Direct interaction with student leads, mentors, and visiting speakers.',
  'Access to curated Microsoft Learn pathways and hands-on developer tools.',
];

export function About() {
  return (
    <PageLayout
      title="About"
      description="Learn about the Microsoft Learn Student Community at VIIT, Visakhapatnam — our mission, vision, learning domains, and community culture."
    >
      <PageHeader
        variant="about"
        eyebrow="03 — About"
        title="About Us"
        description="Learn. Build. Grow. Together."
      />

      {/* Editorial Intro Band matching 03 - ABOUT mockup */}
      <section className="py-10 sm:py-12 bg-white border-b border-[#dce3ec]">
        <PageContainer>
          <div className="max-w-3xl space-y-3">
            <p className="text-lg sm:text-xl font-medium text-ink leading-relaxed">
              The Microsoft Learn Student Community at Vignan&apos;s Institute of Information
              Technology, Visakhapatnam is a community of curious minds — students who love
              technology, share knowledge, and build innovative solutions.
            </p>
          </div>
        </PageContainer>
      </section>

      {/* Mission & Vision */}
      <section className="py-12 sm:py-16 bg-warm-white">
        <PageContainer>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card padding="lg" className="border-t-4 border-t-azure">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-light-blue text-navy border border-[#bfd8f3] flex items-center justify-center shrink-0">
                  <Target className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-ink">Our Mission</h2>
                  <p className="mt-2 text-sm sm:text-base text-muted leading-relaxed">
                    To empower VIIT students with practical technical skills, peer mentorship,
                    and collaborative build experiences that bridge academic foundations with
                    modern industry engineering.
                  </p>
                </div>
              </div>
            </Card>

            <Card padding="lg" className="border-t-4 border-t-ms-yellow">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[#fff4d4] text-ink border border-[#f5d26b] flex items-center justify-center shrink-0">
                  <Compass className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-ink">Our Vision</h2>
                  <p className="mt-2 text-sm sm:text-base text-muted leading-relaxed">
                    To cultivate an inclusive, student-driven developer ecosystem on campus where
                    learners of every background confidently explore cloud, AI, web, and software
                    engineering together.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </PageContainer>
      </section>

      {/* What the Community Does & Learning Domains */}
      <section className="py-12 sm:py-16 bg-white border-y border-[#dce3ec]">
        <PageContainer>
          <SectionHeading
            eyebrow="Learning Domains"
            title="What Students Explore at MSLC"
            description="Our sessions focus on hands-on technologies and real engineering practices rather than passive theory."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {learningDomains.map((domain) => (
              <Card key={domain.name} hoverable>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-light-blue/70 flex items-center justify-center shrink-0">
                    {domain.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-ink">{domain.name}</h3>
                    <p className="mt-1.5 text-sm text-muted leading-relaxed">
                      {domain.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* Activities & Community Benefits */}
      <section className="py-12 sm:py-16 bg-warm-white">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              <Badge variant="navy" className="uppercase">
                Learning Culture
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-bold text-ink">
                How We Learn and Build
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                MSLC combines structured study jams, guided workshops, hackathons, and open
                Q&amp;A sessions. Students don&apos;t just attend talks—they collaborate in
                domain teams to design, build, and document real projects.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <Badge variant="azure">Workshops</Badge>
                <Badge variant="yellow">Hackathons</Badge>
                <Badge variant="green">Study Jams</Badge>
                <Badge variant="red">Tech Talks</Badge>
                <Badge variant="neutral">Open Source</Badge>
              </div>
            </div>

            <div className="lg:col-span-6">
              <Card padding="lg">
                <div className="flex items-center gap-2.5 mb-4">
                  <BookOpen className="w-5 h-5 text-azure" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-ink">Why Students Join</h3>
                </div>
                <ul className="space-y-3">
                  {communityBenefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-sm text-ink leading-relaxed"
                    >
                      <Users className="w-4 h-4 text-azure shrink-0 mt-1" aria-hidden="true" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        </PageContainer>
      </section>

      <JoinBanner />
    </PageLayout>
  );
}
