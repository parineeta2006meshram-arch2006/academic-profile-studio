import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User } from 'lucide-react';
import portraitImg from '../assets/images/professor_portrait.webp';
import { PROFESSOR_PROFILE, TRAJECTORY_TABS } from '../data/portfolioData';

export default function AboutSection() {
  const [activeTabId, setActiveTabId] = useState<'background' | 'approach' | 'journey'>('background');
  const [portraitError, setPortraitError] = useState(false);

  const activeTab = TRAJECTORY_TABS.find((t) => t.id === activeTabId) ?? TRAJECTORY_TABS[0];

  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-[#FBF9F5] dark:bg-[#121110] border-b border-[#DFD8CC] dark:border-[#2E2A26]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Editorial Index Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-12 border-b border-[#DFD8CC] dark:border-[#2E2A26]">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#6E1E2B] dark:text-[#D4AF6A] mb-2">
              01 · Professor Introduction
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#1C1917] dark:text-[#F5F2EB]">
              Scholarly Biography &amp; Academic Ethos
            </h2>
          </div>
          <p className="text-xs text-[#78716C] dark:text-[#8A8278] max-w-xs sm:text-right">
            {PROFESSOR_PROFILE.notice}
          </p>
        </div>

        {/* Two-Column Editorial Composition Inspired by Reference */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Complete Uncropped Portrait & Designation Beneath */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="p-3 bg-[#F3EFE7] dark:bg-[#1A1816] border border-[#DFD8CC] dark:border-[#2E2A26]">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EBE5DA] dark:bg-[#221F1C]">
                {!portraitError ? (
                  <img
                    src={portraitImg}
                    alt="Editorial portrait of Prof. Ananya Deshmukh standing beside a tall sunlit library window"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-[#78716C] dark:text-[#8A8278] p-6 text-center">
                    <User className="w-12 h-12" />
                    <span className="font-serif text-lg">{PROFESSOR_PROFILE.name}</span>
                  </div>
                )}
              </div>

              <div className="pt-5 pb-3 px-2 text-center space-y-1.5">
                <h3 className="font-serif text-2xl sm:text-[26px] font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                  {PROFESSOR_PROFILE.name}
                </h3>
                <p className="text-sm font-medium text-[#6E1E2B] dark:text-[#D4AF6A]">
                  {PROFESSOR_PROFILE.honorificTitle}
                </p>
                <p className="text-xs text-[#57534E] dark:text-[#B8B1A6]">
                  {PROFESSOR_PROFILE.department}
                </p>
                <p className="font-mono text-[11px] text-[#78716C] dark:text-[#8A8278] pt-1">
                  {PROFESSOR_PROFILE.institution}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Drop-Cap Prose & Interactive Trajectory Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-5 max-w-prose">
              <p className="text-base sm:text-[17px] leading-[1.8] text-[#1C1917] dark:text-[#F5F2EB] first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.85] first-letter:text-[#6E1E2B] dark:first-letter:text-[#D4AF6A]">
                I serve in this demonstration portfolio as Chair of Computational Humanities and
                Systems Philosophy, examining how formal computational models, historical archives,
                and civic institutions shape modern understanding. Across research and seminar
                teaching, my work seeks a rigorous middle ground between mathematical precision and
                humanistic interpretation.
              </p>

              <p className="text-base sm:text-[17px] leading-[1.8] text-[#57534E] dark:text-[#B8B1A6]">
                Whether advising engineering cohorts on ethical software trade-offs or guiding
                postgraduate fellows through archival monographs, I view scholarship as a public
                trust—one built on lucid prose, verifiable evidence, and patient mentorship.
              </p>
            </div>

            {/* Interactive Academic Trajectory Switcher */}
            <div className="pt-4 border-t border-[#DFD8CC] dark:border-[#2E2A26]">
              <div
                role="tablist"
                aria-label="Academic trajectory details"
                className="flex flex-wrap items-center gap-2 pb-6"
              >
                {TRAJECTORY_TABS.map((tab) => {
                  const selected = tab.id === activeTabId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveTabId(tab.id)}
                      className={`px-4 py-2 text-xs font-medium tracking-wide whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#6E1E2B] dark:bg-[#C85A6B] text-[#FBF9F5] dark:text-[#121110] border-[#6E1E2B] dark:border-[#C85A6B]'
                          : 'bg-transparent text-[#57534E] dark:text-[#B8B1A6] border-[#DFD8CC] dark:border-[#2E2A26] hover:border-[#6E1E2B] dark:hover:border-[#D4AF6A] hover:text-[#1C1917] dark:hover:text-[#F5F2EB]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="p-6 sm:p-8 bg-[#F3EFE7] dark:bg-[#1A1816] border border-[#DFD8CC] dark:border-[#2E2A26] space-y-5"
                >
                  <h4 className="font-serif text-2xl font-medium text-[#1C1917] dark:text-[#F5F2EB]">
                    {activeTab.heading}
                  </h4>

                  <div className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-[#57534E] dark:text-[#B8B1A6]">
                    {activeTab.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[#DFD8CC] dark:border-[#2E2A26]">
                    <p className="font-mono text-[11px] tracking-wider text-[#6E1E2B] dark:text-[#D4AF6A] mb-3">
                      Key Milestones (Sample Record)
                    </p>
                    <ul className="space-y-2 text-sm text-[#1C1917] dark:text-[#F5F2EB]">
                      {activeTab.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-baseline gap-3">
                          <span className="font-mono text-xs tabular-nums text-[#9E7B3B] dark:text-[#D4AF6A] shrink-0">
                            0{idx + 1}.
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
