import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, BookOpenCheck } from 'lucide-react';
import symposiumHallImg from '../assets/images/symposium_lecture_hall.webp';
import { EXPERTISE_DOMAINS, TEACHING_PILLARS } from '../data/portfolioData';

export default function ExpertiseAndTeaching() {
  const [expandedPillar, setExpandedPillar] = useState<string>(TEACHING_PILLARS[0].index);
  const [hallImgError, setHallImgError] = useState(false);

  return (
    <>
      {/* 02 · Academic Expertise */}
      <section
        id="expertise"
        className="py-20 sm:py-28 bg-[#F3EFE7] dark:bg-[#1A1816] border-b border-[#DFD8CC] dark:border-[#2E2A26]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Sticky Left Narrative Column */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start space-y-5">
              <p className="font-mono text-xs tracking-wider text-[#6E1E2B] dark:text-[#D4AF6A]">
                02 · Academic Expertise
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#1C1917] dark:text-[#F5F2EB]">
                Disciplines, Subjects &amp; Analytical Lens
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#57534E] dark:text-[#B8B1A6]">
                Scholarship sits at the convergence of formal systems design, archival stewardship,
                and moral philosophy—equipping technical practitioners and humanities researchers
                with a shared vocabulary.
              </p>
              <div className="pt-4 border-t border-[#DFD8CC] dark:border-[#2E2A26] text-xs text-[#78716C] dark:text-[#8A8278] space-y-1">
                <p className="font-medium text-[#1C1917] dark:text-[#F5F2EB]">
                  Advisory Scope (Sample)
                </p>
                <p>Graduate Theses · Curriculum Boards · Civic Tech Ethics</p>
              </div>
            </div>

            {/* Right Column: Hairline 2x2 Architectural Grid */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#DFD8CC] dark:border-[#2E2A26]">
              {EXPERTISE_DOMAINS.map((domain, idx) => (
                <motion.article
                  key={domain.numeral}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="p-7 sm:p-8 bg-[#FBF9F5] dark:bg-[#121110] border-r border-b border-[#DFD8CC] dark:border-[#2E2A26] flex flex-col justify-between gap-6 transition-colors hover:bg-[#F7F3EB] dark:hover:bg-[#181614]"
                >
                  <div className="space-y-3">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-serif italic text-2xl text-[#6E1E2B] dark:text-[#D4AF6A]">
                        {domain.numeral}.
                      </span>
                      <span className="font-mono text-[11px] tracking-wider text-[#78716C] dark:text-[#8A8278]">
                        {domain.category}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl font-medium text-[#1C1917] dark:text-[#F5F2EB]">
                      {domain.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#57534E] dark:text-[#B8B1A6]">
                      {domain.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#DFD8CC] dark:border-[#2E2A26]">
                    <p className="text-xs leading-relaxed text-[#1C1917] dark:text-[#F5F2EB]">
                      {domain.topics.map((topic, tIdx) => (
                        <span key={topic}>
                          {topic}
                          {tIdx < domain.topics.length - 1 && (
                            <span aria-hidden="true" className="mx-2 text-[#9E7B3B] dark:text-[#D4AF6A]">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03 · Teaching Philosophy */}
      <section
        id="teaching"
        className="py-20 sm:py-28 bg-[#FBF9F5] dark:bg-[#121110] border-b border-[#DFD8CC] dark:border-[#2E2A26]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
          {/* Header & Editorial Pull Quote */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-6 space-y-3">
              <p className="font-mono text-xs tracking-wider text-[#6E1E2B] dark:text-[#D4AF6A]">
                03 · Teaching Philosophy
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#1C1917] dark:text-[#F5F2EB]">
                Pedagogy of Patient Inquiry
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#57534E] dark:text-[#B8B1A6]">
                A seminar room succeeds when students stop treating frameworks as received dogma and
                begin reading them as historical choices—choices they are capable of questioning,
                refining, and rebuilding.
              </p>
            </div>
          </div>

          {/* Centered Serif Pull Quote framed by delicate top/bottom hairline rules */}
          <motion.blockquote
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8 }}
            className="py-10 px-4 sm:px-12 border-y border-[#DFD8CC] dark:border-[#2E2A26] text-center max-w-4xl mx-auto"
          >
            <p className="font-serif italic text-2xl sm:text-3xl lg:text-[34px] leading-[1.35] text-[#1C1917] dark:text-[#F5F2EB]">
              “To teach systems engineering without philosophical scrutiny is to hand students
              compasses without ever discussing what constitutes true north.”
            </p>
            <footer className="mt-4 font-mono text-xs tracking-wider text-[#78716C] dark:text-[#8A8278]">
              Seminar Opening Note · Sample Academic Manifesto
            </footer>
          </motion.blockquote>

          {/* Split Composition: Lecture Hall Photography + Interactive Pedagogical Pillars */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <motion.figure
              initial={{ opacity: 0, clipPath: 'inset(6% 0% 6% 0%)' }}
              whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex flex-col"
            >
              <div className="relative flex-1 min-h-[280px] lg:min-h-full overflow-hidden border border-[#DFD8CC] dark:border-[#2E2A26] bg-[#EBE5DA] dark:bg-[#1A1816]">
                {!hallImgError ? (
                  <img
                    src={symposiumHallImg}
                    alt="Historic timber-panelled seminar room and tiered lecture hall illuminated by afternoon sunlight"
                    referrerPolicy="no-referrer"
                    onError={() => setHallImgError(true)}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-[#78716C]">
                    <BookOpenCheck className="w-10 h-10 mb-2" />
                    <span className="font-serif text-base">Seminar &amp; Lecture Hall Study</span>
                  </div>
                )}
              </div>
              <figcaption className="mt-3 font-serif italic text-xs text-[#78716C] dark:text-[#8A8278]">
                Fig. 02 — Seminar &amp; colloquium table study, reflecting small-group critique practice.
              </figcaption>
            </motion.figure>

            {/* Interactive Expandable Pedagogical Pillars */}
            <div className="lg:col-span-7 divide-y divide-[#DFD8CC] dark:divide-[#2E2A26] border-y border-[#DFD8CC] dark:border-[#2E2A26]">
              {TEACHING_PILLARS.map((pillar) => {
                const isOpen = expandedPillar === pillar.index;
                return (
                  <div key={pillar.index} className="py-5">
                    <button
                      type="button"
                      onClick={() => setExpandedPillar(isOpen ? '' : pillar.index)}
                      aria-expanded={isOpen}
                      className="w-full flex items-start justify-between gap-4 text-left group cursor-pointer"
                    >
                      <div className="flex items-baseline gap-4 sm:gap-6">
                        <span className="font-mono text-xs tabular-nums text-[#6E1E2B] dark:text-[#D4AF6A] shrink-0">
                          {pillar.index}
                        </span>
                        <div>
                          <h3 className="font-serif text-2xl font-medium text-[#1C1917] dark:text-[#F5F2EB] group-hover:text-[#6E1E2B] dark:group-hover:text-[#D4AF6A] transition-colors">
                            {pillar.title}
                          </h3>
                          <p className="text-xs text-[#78716C] dark:text-[#8A8278] mt-0.5">
                            {pillar.subtitle}
                          </p>
                        </div>
                      </div>

                      <ChevronDown
                        className={`w-4 h-4 shrink-0 mt-2 text-[#78716C] dark:text-[#8A8278] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#6E1E2B] dark:text-[#D4AF6A]' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pl-8 sm:pl-11 pt-4 space-y-3 text-sm leading-relaxed text-[#57534E] dark:text-[#B8B1A6]">
                            <p>{pillar.description}</p>
                            <p className="text-xs text-[#1C1917] dark:text-[#F5F2EB] bg-[#F3EFE7] dark:bg-[#1A1816] px-4 py-3 border border-[#DFD8CC] dark:border-[#2E2A26]">
                              <span className="font-medium text-[#6E1E2B] dark:text-[#D4AF6A]">
                                Learning Methodology:{' '}
                              </span>
                              {pillar.methodology}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
