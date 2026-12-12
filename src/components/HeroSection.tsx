import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, BookOpen } from 'lucide-react';
import heroLibraryImg from '../assets/images/hero_grand_library.webp';
import { HERO_CONTENT, PROFESSOR_PROFILE } from '../data/portfolioData';

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // GPU-composited parallax transform only
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.15]);

  const scrollToAbout = () => {
    const el = document.getElementById('about');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[88vh] lg:min-h-[92vh] w-full overflow-hidden flex items-end bg-[#1C1917]"
    >
      {/* Background Grand Library Photograph with Cinematic Reveal & Subtle Parallax */}
      <motion.div
        style={{ y: imageY }}
        initial={{ scale: 1.06, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 -top-6 -bottom-16 will-change-transform"
      >
        {!imgError ? (
          <img
            src={heroLibraryImg}
            alt="Grand neoclassical university library reading room with arched ceilings and timber bookshelves"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#2B241E] via-[#1C1917] to-[#3A2226] flex items-center justify-center">
            <BookOpen className="w-12 h-12 text-[#D4AF6A]/60" />
          </div>
        )}
      </motion.div>

      {/* Measured Contrast Scrim for WCAG AAA Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#121110]/90 via-[#121110]/45 to-[#121110]/35"
      />

      {/* Editorial Foreground Composition */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-12 sm:pb-16 lg:pb-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-5">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-xs sm:text-[13px] tracking-wider text-[#D4AF6A]"
            >
              {HERO_CONTENT.kicker}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif font-medium text-[#FBF9F5] tracking-tight leading-[1.04]"
              style={{ fontSize: 'clamp(2.65rem, 5.5vw, 4.85rem)' }}
            >
              {HERO_CONTENT.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl text-base sm:text-lg text-[#EBE5DA] leading-relaxed"
            >
              {HERO_CONTENT.subtitle}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex flex-col lg:items-end justify-end gap-5"
          >
            <button
              type="button"
              onClick={scrollToAbout}
              className="group inline-flex items-center gap-3 px-5 py-3 border border-[#D4AF6A]/60 bg-[#121110]/55 hover:bg-[#6E1E2B] hover:border-[#6E1E2B] text-[#FBF9F5] text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Enter Academic Profile</span>
              <ArrowDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
            </button>

            <p className="font-serif italic text-xs text-[#EBE5DA]/75 lg:text-right">
              {HERO_CONTENT.figureCaption} · {PROFESSOR_PROFILE.department}
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
