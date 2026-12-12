import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS, PROFESSOR_PROFILE } from '../data/portfolioData';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  activeSection: string;
}

export default function Navbar({ theme, onToggleTheme, activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 56);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileMenuOpen]);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FBF9F5]/92 dark:bg-[#121110]/92 backdrop-blur-md border-b border-[#DFD8CC] dark:border-[#2E2A26] shadow-xs'
            : 'bg-gradient-to-b from-black/55 via-black/25 to-transparent border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Single-line Professor Wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`font-serif text-xl sm:text-2xl font-semibold tracking-tight whitespace-nowrap shrink-0 transition-colors ${
              scrolled
                ? 'text-[#1C1917] dark:text-[#F5F2EB]'
                : 'text-[#FBF9F5]'
            }`}
          >
            {PROFESSOR_PROFILE.shortName}
          </a>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`relative py-1.5 text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors ${
                    scrolled
                      ? isActive
                        ? 'text-[#6E1E2B] dark:text-[#D4AF6A]'
                        : 'text-[#57534E] dark:text-[#B8B1A6] hover:text-[#1C1917] dark:hover:text-[#F5F2EB]'
                      : isActive
                        ? 'text-[#FBF9F5]'
                        : 'text-[#FBF9F5]/80 hover:text-[#FBF9F5]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] ${
                        scrolled
                          ? 'bg-[#6E1E2B] dark:bg-[#D4AF6A]'
                          : 'bg-[#D4AF6A]'
                      }`}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Theme Switch & Mobile Drawer Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className={`inline-flex items-center gap-2 px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                scrolled
                  ? 'border-[#DFD8CC] dark:border-[#2E2A26] text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#6E1E2B] dark:hover:border-[#D4AF6A] bg-[#F3EFE7]/70 dark:bg-[#1A1816]/80'
                  : 'border-white/25 text-[#FBF9F5] hover:border-white/60 bg-black/25'
              }`}
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#D4AF6A]" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className={`lg:hidden inline-flex items-center justify-center w-10 h-10 border transition-colors cursor-pointer ${
                scrolled
                  ? 'border-[#DFD8CC] dark:border-[#2E2A26] text-[#1C1917] dark:text-[#F5F2EB]'
                  : 'border-white/25 text-[#FBF9F5] bg-black/25'
              }`}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Editorial Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-30 pt-20 pb-8 px-6 bg-[#FBF9F5] dark:bg-[#121110] text-[#1C1917] dark:text-[#F5F2EB] overflow-y-auto lg:hidden"
          >
            <div className="max-w-md mx-auto flex flex-col justify-between min-h-full">
              <div>
                <p className="font-mono text-xs tracking-wider text-[#78716C] dark:text-[#8A8278] pb-4 border-b border-[#DFD8CC] dark:border-[#2E2A26]">
                  Portfolio Index
                </p>
                <nav aria-label="Mobile navigation" className="divide-y divide-[#DFD8CC] dark:divide-[#2E2A26]">
                  {NAV_LINKS.map((link, index) => {
                    const isActive = activeSection === link.id;
                    return (
                      <a
                        key={link.id}
                        href={`#${link.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(link.id);
                        }}
                        className="flex items-baseline justify-between py-4 group"
                      >
                        <span
                          className={`font-serif text-3xl font-medium transition-colors ${
                            isActive
                              ? 'text-[#6E1E2B] dark:text-[#D4AF6A]'
                              : 'text-[#1C1917] dark:text-[#F5F2EB] group-hover:text-[#6E1E2B] dark:group-hover:text-[#D4AF6A]'
                          }`}
                        >
                          {link.label}
                        </span>
                        <span className="font-mono text-xs tabular-nums text-[#78716C] dark:text-[#8A8278]">
                          0{index + 1}
                        </span>
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-8 border-t border-[#DFD8CC] dark:border-[#2E2A26] text-xs text-[#57534E] dark:text-[#B8B1A6] space-y-1">
                <p className="font-medium text-[#1C1917] dark:text-[#F5F2EB]">
                  {PROFESSOR_PROFILE.name}
                </p>
                <p>{PROFESSOR_PROFILE.honorificTitle}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
