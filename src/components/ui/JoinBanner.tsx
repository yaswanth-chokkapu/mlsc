import { useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import { CommunityLogo } from '../ui/CommunityLogo';
import { PageContainer } from '../layout/PageContainer';
import { JoinCommunityModal } from '../community/JoinCommunityModal';

interface JoinBannerProps {
  title?: string;
  description?: string;
}

export function JoinBanner({
  title = 'Be a part of something bigger.',
  description = 'Join the Microsoft Learn Student Community at VIIT and shape your future.',
}: JoinBannerProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white border-t border-[#0d4d8c]">
        <PageContainer className="py-8 sm:py-10">
          <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4 max-w-2xl">
              <div className="hidden sm:flex shrink-0">
                <CommunityLogo size="md" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                  {title}
                </h2>
                <p className="mt-1 text-sm sm:text-base text-light-blue leading-relaxed">
                  {description}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="hidden lg:flex items-center gap-2 mr-2" aria-hidden="true">
                <span className="w-4 h-4 rounded-[3px] bg-azure/70" />
                <span className="w-4 h-4 rounded-[3px] bg-ms-yellow/80" />
              </div>

              <Button
                type="button"
                onClick={() => setIsModalOpen(true)}
                variant="primary"
                size="md"
                className="w-full sm:w-auto font-bold px-6 py-3 cursor-pointer shadow-md hover:shadow-lg"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Join the Community</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </PageContainer>
      </section>

      <JoinCommunityModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
