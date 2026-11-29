import { useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import { CommunityLogo } from '../ui/CommunityLogo';
import { PageContainer } from '../layout/PageContainer';
import { JoinCommunityModal } from '../community/JoinCommunityModal';

export function HeroSection() {
  const [isCommunityModalOpen, setIsCommunityModalOpen] = useState(false);

  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white py-10 sm:py-16 lg:py-20">
        {/* Subtle flat architectural panes matching the reference hero */}
        <div
          className="pointer-events-none absolute inset-0 hidden lg:block"
          aria-hidden="true"
        >
          <div className="absolute right-0 top-0 h-full w-[48%] bg-[#07447f]/70" />
          <div className="absolute right-[14%] top-6 h-[72%] w-64 bg-[#0b549a]/45 rounded-sm" />
          <div className="absolute right-0 bottom-0 h-40 w-[34%] bg-[#094b8a]/65" />
        </div>

        <PageContainer className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
            <div className="lg:col-span-6 space-y-5 sm:space-y-6 animate-[fade-in-up_0.45s_ease-out_both]">
              <h1 className="text-[38px] sm:text-5xl lg:text-[62px] font-extrabold tracking-[-0.03em] leading-[1.02] text-white">
                <span className="block">Learn.</span>
                <span className="block">Build.</span>
                <span className="block">Create.</span>
              </h1>

              <p className="text-base sm:text-lg text-light-blue/95 max-w-lg leading-relaxed">
                A student community at VIIT, Visakhapatnam for exploring Microsoft technologies
                and building real-world solutions.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
                <Button
                  to="/events"
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto font-bold shadow-subtle"
                >
                  <span>Explore Events</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  onClick={() => setIsCommunityModalOpen(true)}
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto font-bold cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                  <span>Join the Community</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center lg:justify-end animate-[scale-in_0.5s_ease-out_80ms_both]">
              <div className="relative w-full max-w-[290px] sm:max-w-[430px] py-3 sm:py-4 px-2 sm:px-5">
                {/* Deliberate Microsoft-colored geometric accent squares around laptop */}
                <span
                  className="absolute top-1 left-3 sm:top-2 sm:left-4 w-4 h-4 sm:w-5 sm:h-5 rounded-[3px] bg-ms-green"
                  aria-hidden="true"
                />
                <span
                  className="absolute top-10 left-8 sm:top-12 sm:left-10 w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-[2px] bg-azure"
                  aria-hidden="true"
                />
                <span
                  className="absolute top-1/2 -left-1 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-[3px] bg-ms-yellow"
                  aria-hidden="true"
                />
                <span
                  className="absolute bottom-2 left-2 sm:bottom-3 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-[3px] bg-light-blue/30"
                  aria-hidden="true"
                />
                <span
                  className="absolute bottom-6 right-1 sm:bottom-8 w-4 h-4 sm:w-5 sm:h-5 rounded-[3px] bg-ms-red"
                  aria-hidden="true"
                />

                {/* Tilted yellow backing frame */}
                <div
                  className="absolute inset-x-5 inset-y-4 sm:inset-x-7 sm:inset-y-6 rounded-lg bg-ms-yellow rotate-3"
                  aria-hidden="true"
                />

                {/* Tilted flat laptop frame matching the hero reference */}
                <div className="relative -rotate-2 bg-[#f1f5f9] border-2 border-white rounded-xl p-2.5 sm:p-4 shadow-card">
                  <div className="bg-navy rounded-lg border border-[#0d4d8c] py-8 sm:py-12 px-4 sm:px-6 flex flex-col items-center justify-center text-center">
                    <CommunityLogo size="lg" shieldOnly />
                    <p className="mt-4 text-xs sm:text-sm font-semibold tracking-wide text-light-blue">
                      Microsoft Student Learn Community • VIIT
                    </p>
                  </div>

                  {/* Laptop hinge & base */}
                  <div className="mt-2.5 h-2.5 rounded-b-md bg-[#cbd5e1] flex items-center justify-center">
                    <span className="w-12 h-1 rounded-full bg-[#94a3b8]" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      <JoinCommunityModal
        isOpen={isCommunityModalOpen}
        onClose={() => setIsCommunityModalOpen(false)}
      />
    </>
  );
}
