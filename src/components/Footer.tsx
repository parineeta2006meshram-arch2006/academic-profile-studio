import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, PROFESSOR_PROFILE } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#F3EFE7] dark:bg-[#1A1816] text-[#1C1917] dark:text-[#F5F2EB] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#DFD8CC] dark:border-[#2E2A26]">
          {/* Colophon & Institutional Link */}
          <div className="md:col-span-5 space-y-4">
            <p className="font-serif text-2xl sm:text-3xl font-medium">
              {PROFESSOR_PROFILE.name}
            </p>
            <p className="text-xs sm:text-[13px] leading-relaxed text-[#57534E] dark:text-[#B8B1A6] max-w-sm">
              {PROFESSOR_PROFILE.honorificTitle} · {PROFESSOR_PROFILE.department}.{' '}
              {PROFESSOR_PROFILE.notice}
            </p>

            <div className="pt-2">
              <p className="font-mono text-[11px] tracking-wider text-[#78716C] dark:text-[#8A8278] mb-2">
                Official Institutional Partner
              </p>
              <a
                href="https://www.dypcoei.edu.in/incubation-centre/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border border-[#6E1E2B]/40 dark:border-[#D4AF6A]/40 bg-[#FBF9F5] dark:bg-[#121110] text-[#6E1E2B] dark:text-[#D4AF6A] hover:bg-[#6E1E2B] hover:text-[#FBF9F5] dark:hover:bg-[#D4AF6A] dark:hover:text-[#121110] transition-colors"
              >
                <span>DYPCOEI Incubation Centre</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-4 space-y-4">
            <p className="font-mono text-[11px] tracking-wider text-[#78716C] dark:text-[#8A8278]">
              Section Directory
            </p>
            <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="text-[#57534E] dark:text-[#B8B1A6] hover:text-[#6E1E2B] dark:hover:text-[#D4AF6A] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#expertise"
                className="text-[#57534E] dark:text-[#B8B1A6] hover:text-[#6E1E2B] dark:hover:text-[#D4AF6A] transition-colors"
              >
                Expertise
              </a>
              <a
                href="#student-corner"
                className="text-[#57534E] dark:text-[#B8B1A6] hover:text-[#6E1E2B] dark:hover:text-[#D4AF6A] transition-colors"
              >
                Student Corner
              </a>
            </nav>
          </div>

          {/* Institutional Credit & Back to Top */}
          <div className="md:col-span-3 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="font-mono text-[11px] tracking-wider text-[#78716C] dark:text-[#8A8278]">
                Institutional Credit
              </p>
              <a
                href="https://www.dypcoei.edu.in/incubation-centre/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-1.5 text-sm font-medium text-[#1C1917] dark:text-[#F5F2EB] hover:text-[#6E1E2B] dark:hover:text-[#D4AF6A] transition-colors"
              >
                <span>Designed by Incubation Center, DYPCOEI</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0 mt-1" />
              </a>
            </div>

            <div>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border border-[#DFD8CC] dark:border-[#2E2A26] bg-[#FBF9F5] dark:bg-[#121110] text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#6E1E2B] dark:hover:border-[#D4AF6A] transition-colors cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Back to Top</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#78716C] dark:text-[#8A8278]">
          <p>
            © {new Date().getFullYear()} {PROFESSOR_PROFILE.name} · Academic Portfolio Demonstration
          </p>
          <a
            href="https://www.dypcoei.edu.in/incubation-centre/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#6E1E2B] dark:hover:text-[#D4AF6A] transition-colors"
          >
            Designed by Incubation Center, DYPCOEI
          </a>
        </div>
      </div>
    </footer>
  );
}
