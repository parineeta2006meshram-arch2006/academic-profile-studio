import { useEffect, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ExpertiseAndTeaching from './components/ExpertiseAndTeaching';
import ResearchAndPublications from './components/ResearchAndPublications';
import ExperienceAndStudentCorner from './components/ExperienceAndStudentCorner';
import NewsAndContact from './components/NewsAndContact';
import Footer from './components/Footer';
import { NAV_LINKS } from './data/portfolioData';

type ThemeMode = 'light' | 'dark';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'light';
  });

  const [activeSection, setActiveSection] = useState<string>('about');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('prof-portfolio-theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FBF9F5] dark:bg-[#121110] text-[#1C1917] dark:text-[#F5F2EB] transition-colors duration-300">
        {/* Subtle Scroll Reading Progress Hairline */}
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-[2px] bg-[#6E1E2B] dark:bg-[#D4AF6A] origin-left z-50"
        />

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          activeSection={activeSection}
        />

        <main>
          <HeroSection />
          <AboutSection />
          <ExpertiseAndTeaching />
          <ResearchAndPublications />
          <ExperienceAndStudentCorner />
          <NewsAndContact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
