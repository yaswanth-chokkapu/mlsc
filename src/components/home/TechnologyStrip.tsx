import { CommunityLogo } from '../ui/CommunityLogo';
import { PageContainer } from '../layout/PageContainer';

const domains = ['CLOUD', 'WEB', 'DATA', 'DEVELOPMENT', 'DESIGN'];

export function TechnologyStrip() {
  return (
    <section
      aria-label="Core technology domains"
      className="bg-white border-y border-[#dce3ec] py-3.5"
    >
      <PageContainer>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <div className="inline-flex items-center gap-2.5 pr-2">
              <CommunityLogo size="sm" />
              <span className="text-xs sm:text-[13px] font-extrabold tracking-[0.14em] text-ink uppercase">
                AI / ML
              </span>
            </div>

            {domains.map((domain) => (
              <div key={domain} className="inline-flex items-center gap-3">
                <span className="text-azure font-bold" aria-hidden="true">
                  •
                </span>
                <span className="text-xs sm:text-[13px] font-bold tracking-[0.14em] text-ink uppercase">
                  {domain}
                </span>
              </div>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3 flex-1 max-w-xs ml-4" aria-hidden="true">
            <span className="h-px flex-1 bg-[#cbd5e1]" />
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-[3px] bg-azure" />
              <span className="w-3.5 h-3.5 rounded-[3px] bg-ms-green" />
              <span className="w-3.5 h-3.5 rounded-[3px] bg-ms-red" />
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
