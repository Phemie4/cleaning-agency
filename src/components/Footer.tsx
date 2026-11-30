import { LusterMark, type PageId } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#111111]/12 bg-[#E8E7E0] py-12">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-3 cursor-pointer text-left"
        >
          <LusterMark className="w-6 h-6 shrink-0" />
          <span className="font-[Manrope] font-extrabold text-[18px] tracking-[-0.03em] text-[#111111]">
            Luster
          </span>
          <span className="text-[13px] text-[#666666] ml-2">
            © {new Date().getFullYear()} Luster Surface Care LLC
          </span>
        </button>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-[14px] font-medium text-[#111111]/75"
        >
          <button
            type="button"
            onClick={() => onNavigate('expertise')}
            className="hover:text-[#111111] transition-colors cursor-pointer"
          >
            Expertise
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="hover:text-[#111111] transition-colors cursor-pointer"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => onNavigate('blog')}
            className="hover:text-[#111111] transition-colors cursor-pointer"
          >
            Blog
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="hover:text-[#111111] transition-colors cursor-pointer"
          >
            Contact
          </button>
          <button
            type="button"
            onClick={() => onNavigate('booking')}
            className="text-[#111111] font-semibold underline underline-offset-4 decoration-[#FFD91A] decoration-2 hover:bg-[#FFD91A] px-1 transition-colors cursor-pointer"
          >
            Booking
          </button>
        </nav>
      </div>
    </footer>
  );
}
