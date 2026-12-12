import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, BookOpen, Download, FileCheck2 } from 'lucide-react';
import {
  COURSE_MATERIALS,
  CourseMaterial,
  EDUCATIONAL_LINKS,
  EXPERIENCE_STATS,
  PROFESSOR_PROFILE,
  STUDENT_ANNOUNCEMENTS,
  TIMELINE_ENTRIES,
} from '../data/portfolioData';
import EditorialModal from './EditorialModal';

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(shouldReduceMotion ? value : 0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayValue(value);
      return;
    }
    if (!inView) return;

    const duration = 900;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, shouldReduceMotion, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue < 10 && value < 10 ? `0${displayValue}` : displayValue}
      {suffix}
    </span>
  );
}

type TimelineFilter = 'all' | 'appointment' | 'honour';
type MaterialFilter = 'All' | 'Syllabi' | 'Lecture Notes' | 'Reading Lists';

export default function ExperienceAndStudentCorner() {
  const [timelineFilter, setTimelineFilter] = useState<TimelineFilter>('all');
  const [materialFilter, setMaterialFilter] = useState<MaterialFilter>('All');
  const [selectedMaterial, setSelectedMaterial] = useState<CourseMaterial | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const visibleTimeline =
    timelineFilter === 'all'
      ? TIMELINE_ENTRIES
      : TIMELINE_ENTRIES.filter((item) => item.type === timelineFilter);

  const visibleMaterials =
    materialFilter === 'All'
      ? COURSE_MATERIALS
      : COURSE_MATERIALS.filter((m) => m.category === materialFilter);

  const handleDownloadSampleCv = () => {
    const lines = [
      `${PROFESSOR_PROFILE.name.toUpperCase()} — SAMPLE CURRICULUM VITAE`,
      `${PROFESSOR_PROFILE.honorificTitle}`,
      `${PROFESSOR_PROFILE.department}`,
      `Note: ${PROFESSOR_PROFILE.notice}`,
      '',
      'ACADEMIC APPOINTMENTS & HONOURS (SAMPLE)',
      '--------------------------------------------------',
      ...TIMELINE_ENTRIES.map(
        (t) => `${t.period} | ${t.role}\n   ${t.institution} (${t.location})\n   ${t.detail}`
      ),
      '',
      `Sample Contact: ${PROFESSOR_PROFILE.sampleEmail}`,
    ].join('\n');

    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Prof-Ananya-Deshmukh-Sample-CV.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      {/* 06 · Academic Experience & Achievements (CV) */}
      <section
        id="cv"
        className="py-20 sm:py-28 bg-[#F3EFE7] dark:bg-[#1A1816] border-b border-[#DFD8CC] dark:border-[#2E2A26]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DFD8CC] dark:border-[#2E2A26]">
            <div>
              <p className="font-mono text-xs tracking-wider text-[#6E1E2B] dark:text-[#D4AF6A] mb-2">
                06 · Curriculum Vitae &amp; Milestones
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#1C1917] dark:text-[#F5F2EB]">
                Academic Experience &amp; Achievements
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setCvModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#6E1E2B] dark:bg-[#C85A6B] text-[#FBF9F5] dark:text-[#121110] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileCheck2 className="w-3.5 h-3.5" />
                <span>Inspect Sample CV</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadSampleCv}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border border-[#DFD8CC] dark:border-[#2E2A26] bg-[#FBF9F5] dark:bg-[#121110] text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#6E1E2B] dark:hover:border-[#D4AF6A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Summary (.txt)</span>
              </button>
            </div>
          </div>

          {/* Animated Demonstration Metrics Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-[#DFD8CC] dark:border-[#2E2A26]">
            {EXPERIENCE_STATS.map((stat) => (
              <div
                key={stat.label}
                className="p-6 sm:p-8 bg-[#FBF9F5] dark:bg-[#121110] border-r border-b border-[#DFD8CC] dark:border-[#2E2A26] space-y-2"
              >
                <p className="font-serif text-4xl sm:text-5xl font-medium text-[#6E1E2B] dark:text-[#D4AF6A]">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-xs sm:text-[13px] text-[#57534E] dark:text-[#B8B1A6]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Chronological Timeline with Filter Tabs */}
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="font-mono text-xs tracking-wider text-[#78716C] dark:text-[#8A8278]">
                Chronological Record (Demonstration Entries)
              </p>

              <div
                role="group"
                aria-label="Filter timeline entries"
                className="flex items-center gap-1 p-1 bg-[#FBF9F5] dark:bg-[#121110] border border-[#DFD8CC] dark:border-[#2E2A26]"
              >
                {(
                  [
                    { id: 'all', label: 'All Milestones' },
                    { id: 'appointment', label: 'Appointments' },
                    { id: 'honour', label: 'Honours' },
                  ] as const
                ).map((tab) => {
                  const active = timelineFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setTimelineFilter(tab.id)}
                      className={`px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#6E1E2B] dark:bg-[#C85A6B] text-[#FBF9F5] dark:text-[#121110]'
                          : 'text-[#57534E] dark:text-[#B8B1A6] hover:text-[#1C1917] dark:hover:text-[#F5F2EB]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative pl-6 sm:pl-8 border-l border-[#DFD8CC] dark:border-[#2E2A26] space-y-8">
              <AnimatePresence mode="popLayout">
                {visibleTimeline.map((entry) => (
                  <motion.div
                    key={entry.id}
                    layout
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 8 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="relative p-6 sm:p-7 bg-[#FBF9F5] dark:bg-[#121110] border border-[#DFD8CC] dark:border-[#2E2A26]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[29px] sm:-left-[37px] top-7 w-2.5 h-2.5 bg-[#6E1E2B] dark:bg-[#D4AF6A] border-2 border-[#F3EFE7] dark:border-[#1A1816]"
                    />

                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-[#DFD8CC] dark:border-[#2E2A26]">
                      <span className="font-mono text-xs tabular-nums text-[#6E1E2B] dark:text-[#D4AF6A]">
                        {entry.period}
                      </span>
                      <span className="font-mono text-[11px] text-[#78716C] dark:text-[#8A8278]">
                        {entry.type === 'appointment' ? 'Academic Appointment' : 'Honour & Fellowship'} ·{' '}
                        {entry.location}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl font-medium text-[#1C1917] dark:text-[#F5F2EB] mt-3">
                      {entry.role}
                    </h3>
                    <p className="text-xs font-medium text-[#57534E] dark:text-[#B8B1A6] mt-1">
                      {entry.institution}
                    </p>
                    <p className="text-sm leading-relaxed text-[#57534E] dark:text-[#B8B1A6] mt-3">
                      {entry.detail}
                    </p>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 07 · Student Corner */}
      <section
        id="student-corner"
        className="py-20 sm:py-28 bg-[#FBF9F5] dark:bg-[#121110] border-b border-[#DFD8CC] dark:border-[#2E2A26]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DFD8CC] dark:border-[#2E2A26]">
            <div>
              <p className="font-mono text-xs tracking-wider text-[#6E1E2B] dark:text-[#D4AF6A] mb-2">
                07 · Student Corner
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#1C1917] dark:text-[#F5F2EB]">
                Course Materials, Notices &amp; Open Resources
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter course materials"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#F3EFE7] dark:bg-[#1A1816] border border-[#DFD8CC] dark:border-[#2E2A26]"
            >
              {(['All', 'Syllabi', 'Lecture Notes', 'Reading Lists'] as const).map((cat) => {
                const active = materialFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setMaterialFilter(cat)}
                    className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#6E1E2B] dark:bg-[#C85A6B] text-[#FBF9F5] dark:text-[#121110]'
                        : 'text-[#57534E] dark:text-[#B8B1A6] hover:text-[#1C1917] dark:hover:text-[#F5F2EB]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Left 7 Cols: Sample Course Materials */}
            <div className="lg:col-span-7 space-y-5">
              <p className="font-mono text-xs tracking-wider text-[#78716C] dark:text-[#8A8278]">
                Sample Course Packets &amp; Reading Guides
              </p>

              <div className="space-y-4">
                <AnimatePresence mode="popLayout">
                  {visibleMaterials.map((item) => (
                    <motion.article
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="p-6 bg-[#F3EFE7] dark:bg-[#1A1816] border border-[#DFD8CC] dark:border-[#2E2A26] flex flex-col sm:flex-row sm:items-center justify-between gap-5"
                    >
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#6E1E2B] dark:text-[#D4AF6A]">
                          <span>{item.code}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#78716C] dark:text-[#8A8278]">{item.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#78716C] dark:text-[#8A8278]">{item.term}</span>
                        </div>
                        <h3 className="font-serif text-2xl font-medium text-[#1C1917] dark:text-[#F5F2EB]">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#57534E] dark:text-[#B8B1A6]">
                          {item.overview}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedMaterial(item)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border border-[#DFD8CC] dark:border-[#2E2A26] bg-[#FBF9F5] dark:bg-[#121110] text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#6E1E2B] dark:hover:border-[#D4AF6A] hover:text-[#6E1E2B] dark:hover:text-[#D4AF6A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Inspect Outline</span>
                      </button>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* Right 5 Cols: Academic Announcements & Educational Links */}
            <div className="lg:col-span-5 space-y-10">
              {/* Academic Announcements */}
              <div className="p-6 sm:p-7 bg-[#F3EFE7] dark:bg-[#1A1816] border border-[#DFD8CC] dark:border-[#2E2A26] space-y-5">
                <div className="flex items-center justify-between border-b border-[#DFD8CC] dark:border-[#2E2A26] pb-3">
                  <p className="font-mono text-xs tracking-wider text-[#6E1E2B] dark:text-[#D4AF6A]">
                    Student Announcements (Sample)
                  </p>
                  <a
                    href="#contact"
                    className="text-xs font-medium text-[#1C1917] dark:text-[#F5F2EB] underline underline-offset-4 hover:text-[#6E1E2B] dark:hover:text-[#D4AF6A]"
                  >
                    Book Office Hours
                  </a>
                </div>

                <div className="divide-y divide-[#DFD8CC] dark:divide-[#2E2A26]">
                  {STUDENT_ANNOUNCEMENTS.map((ann) => (
                    <div key={ann.id} className="py-4 first:pt-1 last:pb-1 space-y-1.5">
                      <p className="font-mono text-[11px] tabular-nums text-[#78716C] dark:text-[#8A8278]">
                        {ann.date}
                      </p>
                      <h4 className="font-serif text-lg font-medium text-[#1C1917] dark:text-[#F5F2EB]">
                        {ann.title}
                      </h4>
                      <p className="text-xs sm:text-[13px] leading-relaxed text-[#57534E] dark:text-[#B8B1A6]">
                        {ann.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Useful Educational Links */}
              <div className="space-y-4">
                <p className="font-mono text-xs tracking-wider text-[#78716C] dark:text-[#8A8278]">
                  Recommended Academic Libraries &amp; Archives
                </p>
                <div className="divide-y divide-[#DFD8CC] dark:divide-[#2E2A26] border-y border-[#DFD8CC] dark:border-[#2E2A26]">
                  {EDUCATIONAL_LINKS.map((res) => (
                    <a
                      key={res.url}
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3.5 flex items-start justify-between gap-4 group"
                    >
                      <div className="space-y-0.5">
                        <p className="text-sm font-medium text-[#1C1917] dark:text-[#F5F2EB] group-hover:text-[#6E1E2B] dark:group-hover:text-[#D4AF6A] transition-colors">
                          {res.title}
                        </p>
                        <p className="text-xs text-[#57534E] dark:text-[#B8B1A6]">
                          {res.description}
                        </p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 shrink-0 mt-0.5 text-[#78716C] group-hover:text-[#6E1E2B] dark:group-hover:text-[#D4AF6A] transition-colors" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Material Preview Modal */}
      <EditorialModal
        isOpen={Boolean(selectedMaterial)}
        onClose={() => setSelectedMaterial(null)}
        kicker={
          selectedMaterial
            ? `${selectedMaterial.code} · ${selectedMaterial.category} · ${selectedMaterial.term}`
            : ''
        }
        title={selectedMaterial?.title ?? ''}
      >
        {selectedMaterial && (
          <div className="space-y-6">
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#57534E] dark:text-[#B8B1A6]">
              {selectedMaterial.overview}
            </p>
            <div className="space-y-3 pt-2 border-t border-[#DFD8CC] dark:border-[#2E2A26]">
              <h4 className="font-mono text-xs tracking-wider text-[#6E1E2B] dark:text-[#D4AF6A]">
                Structured Syllabus &amp; Reading Modules ({selectedMaterial.format})
              </h4>
              <ul className="space-y-2.5 text-sm text-[#1C1917] dark:text-[#F5F2EB]">
                {selectedMaterial.modules.map((mod, idx) => (
                  <li key={idx} className="flex items-baseline gap-3">
                    <span className="font-mono text-xs tabular-nums text-[#9E7B3B] dark:text-[#D4AF6A]">
                      0{idx + 1}.
                    </span>
                    <span>{mod}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-4 border-t border-[#DFD8CC] dark:border-[#2E2A26] flex justify-between items-center gap-4">
              <span className="text-xs text-[#78716C] dark:text-[#8A8278]">
                Sample course packet for student reference.
              </span>
              <a
                href="#contact"
                onClick={() => setSelectedMaterial(null)}
                className="px-4 py-2 bg-[#6E1E2B] dark:bg-[#C85A6B] text-[#FBF9F5] dark:text-[#121110] text-xs font-medium whitespace-nowrap"
              >
                Request Reading Packet
              </a>
            </div>
          </div>
        )}
      </EditorialModal>

      {/* Sample CV Summary Modal */}
      <EditorialModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
        kicker="Curriculum Vitae · Sample Demonstration Record"
        title={PROFESSOR_PROFILE.name}
      >
        <div className="space-y-6">
          <div className="text-sm text-[#57534E] dark:text-[#B8B1A6] space-y-1 pb-4 border-b border-[#DFD8CC] dark:border-[#2E2A26]">
            <p className="font-medium text-[#1C1917] dark:text-[#F5F2EB]">
              {PROFESSOR_PROFILE.honorificTitle}
            </p>
            <p>{PROFESSOR_PROFILE.department}</p>
            <p className="text-xs italic pt-1">{PROFESSOR_PROFILE.notice}</p>
          </div>

          <div className="space-y-4">
            <h4 className="font-mono text-xs tracking-wider text-[#6E1E2B] dark:text-[#D4AF6A]">
              Appointments &amp; Honours
            </h4>
            <div className="space-y-4">
              {TIMELINE_ENTRIES.map((item) => (
                <div key={item.id} className="pb-3 border-b border-[#DFD8CC] dark:border-[#2E2A26] last:border-b-0">
                  <div className="flex justify-between gap-3 text-xs font-mono text-[#78716C] dark:text-[#8A8278]">
                    <span>{item.period}</span>
                    <span>{item.location}</span>
                  </div>
                  <p className="font-serif text-lg font-medium text-[#1C1917] dark:text-[#F5F2EB] mt-0.5">
                    {item.role}
                  </p>
                  <p className="text-xs text-[#57534E] dark:text-[#B8B1A6]">{item.institution}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={handleDownloadSampleCv}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#6E1E2B] dark:bg-[#C85A6B] text-[#FBF9F5] dark:text-[#121110] text-xs font-medium cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Summary (.txt)</span>
            </button>
          </div>
        </div>
      </EditorialModal>
    </>
  );
}
