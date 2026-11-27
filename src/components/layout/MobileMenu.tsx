import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { NavLinkItem } from '../../data/siteConfig';
import { Button } from '../ui/Button';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: NavLinkItem[];
}

export function MobileMenu({ isOpen, onClose, navItems }: MobileMenuProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      id="mobile-navigation"
      className="lg:hidden bg-navy border-t border-white/15 px-4 pb-6 pt-3 animate-[fade-in_150ms_ease-out]"
      role="dialog"
      aria-label="Mobile Navigation"
    >
      <div className="flex justify-end mb-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="p-2 rounded-btn text-light-blue hover:text-white hover:bg-white/10"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Mobile links" className="flex flex-col gap-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onClose}
            className={({ isActive }) =>
              `px-3 py-2.5 rounded-btn text-base font-medium transition-colors ${
                isActive
                  ? 'bg-azure text-white'
                  : 'text-light-blue hover:bg-white/10 hover:text-white'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}

        <div className="pt-3 mt-2 border-t border-white/15" onClick={onClose}>
          <Button
            to="/join"
            variant="primary"
            size="md"
            className="w-full"
          >
            <span className="inline-flex items-center gap-2">
              Join Club <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </Button>
        </div>
      </nav>
    </div>
  );
}
