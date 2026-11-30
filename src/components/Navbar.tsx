import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type PageId = 'home' | 'expertise' | 'booking' | 'about' | 'blog' | 'contact';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function LusterMark({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="28" height="28" rx="6" fill="#111111" />
      <path
        d="M9 21.5L22.5 8"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <rect x="17.5" y="17.5" width="6.5" height="6.5" rx="1.2" fill="#FFD91A" />
      <path
        d="M9 11.5H13.5M11.25 9.25V13.75"
        stroke="#FFD91A"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

const NAV_LINKS: Array<{ label: string; page: PageId }> = [
  { label: 'Expertise', page: 'expertise' },
  { label: 'About', page: 'about' },
  { label: 'Blog', page: 'blog' },
  { label: 'Contact', page: 'contact' },
];

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F0F0EB]/92 backdrop-blur-md border-b border-[#111111]/10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark + single-line wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 text-[#111111] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
          aria-label="Luster Home"
        >
          <LusterMark className="w-7 h-7 shrink-0" />
          <span className="font-[Manrope] text-[1.25rem] font-extrabold tracking-[-0.03em] leading-none">
            Luster
          </span>
        </button>

        {/* Zone 2: Clean single-line text links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-[15px] font-medium text-[#111111]/75"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.page;
            return (
              <button
                key={link.page}
                type="button"
                onClick={() => handleNav(link.page)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-[#FFD91A] after:origin-left after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] ${
                  isActive
                    ? 'text-[#111111] font-semibold after:scale-x-100'
                    : 'hover:text-[#111111] after:scale-x-0 hover:after:scale-x-100'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('booking')}
            aria-current={activePage === 'booking' ? 'page' : undefined}
            className={`hidden sm:inline-flex items-center justify-center px-6 py-2.5 rounded-full text-[14px] font-semibold tracking-[-0.01em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
              activePage === 'booking'
                ? 'bg-[#FFD91A] text-[#111111]'
                : 'bg-[#111111] text-white hover:bg-[#FFD91A] hover:text-[#111111]'
            }`}
          >
            Booking
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#111111]/15 text-[#111111] hover:bg-[#111111]/5 transition-colors cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F0F0EB] border-t border-[#111111]/10 px-5 py-5">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.page;
              return (
                <button
                  key={link.page}
                  type="button"
                  onClick={() => handleNav(link.page)}
                  className={`text-left py-3 px-2 text-[16px] border-b border-[#111111]/8 transition-all cursor-pointer ${
                    isActive
                      ? 'font-bold text-[#111111] bg-[#FFD91A]/40'
                      : 'font-medium text-[#111111] hover:pl-4'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('booking')}
              className="mt-4 w-full py-3.5 px-5 rounded-full bg-[#111111] text-white text-[15px] font-semibold hover:bg-[#FFD91A] hover:text-[#111111] transition-colors cursor-pointer"
            >
              Booking
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
