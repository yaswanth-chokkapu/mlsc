import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { MicrosoftMark } from '../ui/MicrosoftMark';
import { Button } from '../ui/Button';
import { PageContainer } from './PageContainer';
import { MobileMenu } from './MobileMenu';

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 bg-navy text-white border-b border-[#0c4a87]">
      <PageContainer>
        <div className="flex items-center justify-between h-16 sm:h-[72px] gap-4">
          <Link
            to="/"
            className="flex items-center gap-3 min-w-0 group"
            aria-label="Microsoft Student Learn Club Home"
          >
            <MicrosoftMark size="md" />
            <div className="leading-tight truncate">
              <span className="block text-sm font-bold text-white tracking-tight">
                Microsoft
              </span>
              <span className="block text-xs sm:text-[13px] font-medium text-light-blue truncate group-hover:text-ms-yellow transition-colors">
                Student Learn Club
              </span>
            </div>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1.5"
          >
            {siteConfig.primaryNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-md text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
                    isActive
                      ? 'bg-azure text-white font-semibold shadow-subtle'
                      : 'text-light-blue/95 hover:text-white hover:bg-white/10'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="ml-3 pl-3 border-l border-white/15">
              <Button to="/join" variant="primary" size="sm" className="px-4 py-2 font-bold">
                <span>Join Club</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <Button to="/join" variant="primary" size="sm" className="hidden sm:inline-flex font-bold">
              <span>Join Club</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Button>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="p-2 rounded-btn text-white hover:bg-white/10 border border-white/20"
            >
              {menuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </PageContainer>

      <MobileMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        navItems={siteConfig.primaryNav}
      />
    </header>
  );
}
