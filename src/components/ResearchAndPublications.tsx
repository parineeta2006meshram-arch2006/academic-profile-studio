import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, BookMarked, Check, Copy, FileText } from 'lucide-react';
import researchDeskImg from '../assets/images/research_archive_study.webp';
import { PUBLICATIONS, PublicationItem, RESEARCH_THEMES } from '../data/portfolioData';
import EditorialModal from './EditorialModal';

type PubFilter = 'All Works' | 'Monographs' | 'Journal Articles' | 'Symposium Papers';

const PUB_FILTERS: PubFilter[] = [
  'All Works',
  'Monographs',
  'Journal Articles',
  'Symposium Papers',
];

export default function ResearchAndPublications() {
  const [selectedThemeId, setSelectedThemeId] = useState(RESEARCH_THEMES[0].id);
  const [pubFilter, setPubFilter] = useState<PubFilter>('All Works');
  const [activePub, setActivePub] = useState<PublicationItem | null>(null);
  const [copiedBibtex, setCopiedBibtex] = useState(false);
  const [deskImgError, setDeskImgError] = useState(false);

  const activeTheme =
    RESEARCH_THEMES.find((t) => t.id === selectedThemeId) ?? RESEARCH_THEMES[0];

  const filteredPublications =
    pubFilter === 'All Works'
      ? PUBLICATIONS
      : PUBLICATIONS.filter((p) => p.category === pubFilter);

  const handleCopyBibtex = async (bibtex: string) => {
    try {
      await navigator.clipboard.writeText(bibtex);
      setCopiedBibtex(true);
      setTimeout(() => setCopiedBibtex(false), 2200);
    } catch {
      setCopiedBibtex(false);
    }
  };

  return (
    <>
      {/* 04 · Research Interests */}
      <section
        id="research"
        className="py-20 sm:py-28 bg-[#F3EFE7] dark:bg-[#1A1816] border-b border-[#DFD8CC] dark:border-[#2E2A26]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#DFD8CC] dark:border-[#2E2A26]">
            <div>
              <p className="font-mono text-xs tracking-wider text-[#6E1E2B] dark:text-[#D4AF6A] mb-2">
                04 · Research Agenda
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#1C1917] dark:text-[#F5F2EB]">
                Current Lines of Inquiry
              </h2>
            </div>
            <p className="text-sm text-[#57534E] dark:text-[#B8B1A6] max-w-md">
              Select an active research theme below to inspect current guiding questions, empirical
              methods, and seminar notes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Visual Folio + Interactive Theme Selector */}
            <div className="lg:col-span-5 space-y-6">
              <figure>
                <div className="aspect-[4/3] overflow-hidden border border-[#DFD8CC] dark:border-[#2E2A26] bg-[#EBE5DA] dark:bg-[#221F1C]">
                  {!deskImgError ? (
                    <img
                      src={researchDeskImg}
                      alt="Scholarly desk with open geometric treatise, brass compass, glasses, and handwritten notes"
                      referrerPolicy="no-referrer"
                      onError={() => setDeskImgError(true)}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#78716C]">
                      <BookMarked className="w-10 h-10" />
                    </div>
                  )}
                </div>
                <figcaption className="mt-2.5 font-serif italic text-xs text-[#78716C] dark:text-[#8A8278]">
                  Fig. 03 — Archival study &amp; manuscript annotation desk.
                </figcaption>
              </figure>

              <div className="border-t border-[#DFD8CC] dark:border-[#2E2A26] divide-y divide-[#DFD8CC] dark:divide-[#2E2A26]">
                {RESEARCH_THEMES.map((theme) => {
                  const isActive = theme.id === selectedThemeId;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => setSelectedThemeId(theme.id)}
                      className={`w-full py-4 px-4 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#FBF9F5] dark:bg-[#121110] text-[#6E1E2B] dark:text-[#D4AF6A]'
                          : 'text-[#1C1917] dark:text-[#F5F2EB] hover:bg-[#FBF9F5]/60 dark:hover:bg-[#121110]/60'
                      }`}
                    >
                      <div>
                        <span className="block font-mono text-[11px] tracking-wider text-[#78716C] dark:text-[#8A8278]">
                          {theme.code} · {theme.period}
                        </span>
                        <span className="font-serif text-xl font-medium block mt-0.5">
                          {theme.title}
                        </span>
                      </div>
                      <span
                        className={`font-mono text-xs shrink-0 transition-transform ${
                          isActive ? 'translate-x-0.5' : 'opacity-40'
                        }`}
                      >
                        →
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Active Research Dossier */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTheme.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="p-7 sm:p-10 bg-[#FBF9F5] dark:bg-[#121110] border border-[#DFD8CC] dark:border-[#2E2A26] space-y-7"
                >
                  <div className="pb-6 border-b border-[#DFD8CC] dark:border-[#2E2A26] space-y-2">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#6E1E2B] dark:text-[#D4AF6A]">
                      <span>{activeTheme.code}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#78716C] dark:text-[#8A8278]">{activeTheme.period}</span>
                    </div>
                    <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1917] dark:text-[#F5F2EB]">
                      {activeTheme.title}
                    </h3>
                  </div>

                  <p className="text-base leading-relaxed text-[#57534E] dark:text-[#B8B1A6]">
                    {activeTheme.summary}
                  </p>

                  <div className="space-y-3">
                    <h4 className="font-mono text-xs tracking-wider text-[#1C1917] dark:text-[#F5F2EB]">
                      Core Guiding Questions
                    </h4>
                    <ul className="space-y-3">
                      {activeTheme.keyQuestions.map((q, idx) => (
                        <li
                          key={idx}
                          className="flex items-baseline gap-3 text-sm sm:text-[15px] leading-relaxed text-[#1C1917] dark:text-[#F5F2EB]"
                        >
                          <span className="font-mono text-xs tabular-nums text-[#9E7B3B] dark:text-[#D4AF6A] shrink-0">
                            Q{idx + 1}.
                          </span>
                          <span>{q}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#DFD8CC] dark:border-[#2E2A26]">
                    <div>
                      <p className="font-mono text-[11px] tracking-wider text-[#6E1E2B] dark:text-[#D4AF6A] mb-1.5">
                        Research Methodology
                      </p>
                      <p className="text-sm leading-relaxed text-[#57534E] dark:text-[#B8B1A6]">
                        {activeTheme.methodology}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[11px] tracking-wider text-[#6E1E2B] dark:text-[#D4AF6A] mb-1.5">
                        Colloquium Note
                      </p>
                      <p className="text-sm leading-relaxed text-[#57534E] dark:text-[#B8B1A6]">
                        {activeTheme.seminarNote}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 05 · Selected Publications */}
      <section
        id="publications"
        className="py-20 sm:py-28 bg-[#FBF9F5] dark:bg-[#121110] border-b border-[#DFD8CC] dark:border-[#2E2A26]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DFD8CC] dark:border-[#2E2A26]">
            <div>
              <p className="font-mono text-xs tracking-wider text-[#6E1E2B] dark:text-[#D4AF6A] mb-2">
                05 · Selected Publications (Sample Catalog)
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#1C1917] dark:text-[#F5F2EB]">
                Monographs, Articles &amp; Proceedings
              </h2>
            </div>

            {/* Interactive Category Filter Controls */}
            <div
              role="group"
              aria-label="Filter publications by category"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F3EFE7] dark:bg-[#1A1816] border border-[#DFD8CC] dark:border-[#2E2A26]"
            >
              {PUB_FILTERS.map((filter) => {
                const active = pubFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setPubFilter(filter)}
                    className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#6E1E2B] dark:bg-[#C85A6B] text-[#FBF9F5] dark:text-[#121110]'
                        : 'text-[#57534E] dark:text-[#B8B1A6] hover:text-[#1C1917] dark:hover:text-[#F5F2EB]'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editorial Timeline Catalog */}
          <div className="divide-y divide-[#DFD8CC] dark:divide-[#2E2A26] border-b border-[#DFD8CC] dark:border-[#2E2A26]">
            <AnimatePresence mode="popLayout">
              {filteredPublications.map((pub) => (
                <motion.article
                  key={pub.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start group"
                >
                  {/* Year & Category Index */}
                  <div className="lg:col-span-3 flex lg:flex-col items-baseline lg:items-start gap-3">
                    <span className="font-mono text-lg sm:text-xl font-medium tabular-nums text-[#6E1E2B] dark:text-[#D4AF6A]">
                      {pub.year}
                    </span>
                    <span className="font-mono text-xs text-[#78716C] dark:text-[#8A8278]">
                      {pub.category}
                    </span>
                  </div>

                  {/* Publication Content */}
                  <div className="lg:col-span-6 space-y-2.5">
                    <h3 className="font-serif text-2xl sm:text-[26px] font-medium leading-snug text-[#1C1917] dark:text-[#F5F2EB] group-hover:text-[#6E1E2B] dark:group-hover:text-[#D4AF6A] transition-colors">
                      {pub.title}
                    </h3>
                    <p className="text-xs font-medium text-[#57534E] dark:text-[#B8B1A6]">
                      {pub.venue}
                      {pub.coAuthors && (
                        <>
                          <span aria-hidden="true" className="mx-2 text-[#9E7B3B]">
                            ·
                          </span>
                          <span className="italic">{pub.coAuthors}</span>
                        </>
                      )}
                    </p>
                    <p className="text-sm leading-relaxed text-[#57534E] dark:text-[#B8B1A6] pt-1">
                      {pub.description}
                    </p>
                  </div>

                  {/* Interactive Actions */}
                  <div className="lg:col-span-3 flex flex-wrap lg:justify-end items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setCopiedBibtex(false);
                        setActivePub(pub);
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border border-[#DFD8CC] dark:border-[#2E2A26] text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#6E1E2B] dark:hover:border-[#D4AF6A] hover:text-[#6E1E2B] dark:hover:text-[#D4AF6A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Abstract &amp; Cite</span>
                    </button>

                    <a
                      href={pub.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#57534E] dark:text-[#B8B1A6] hover:text-[#6E1E2B] dark:hover:text-[#D4AF6A] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{pub.externalLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Interactive Publication Preview Modal */}
      <EditorialModal
        isOpen={Boolean(activePub)}
        onClose={() => setActivePub(null)}
        kicker={activePub ? `${activePub.category} · ${activePub.year}` : ''}
        title={activePub?.title ?? ''}
      >
        {activePub && (
          <div className="space-y-6">
            <p className="text-sm font-medium text-[#57534E] dark:text-[#B8B1A6]">
              {activePub.venue}
              {activePub.coAuthors ? ` · ${activePub.coAuthors}` : ''}
            </p>

            <div className="space-y-2">
              <h4 className="font-mono text-xs tracking-wider text-[#6E1E2B] dark:text-[#D4AF6A]">
                Abstract (Sample Entry)
              </h4>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#1C1917] dark:text-[#F5F2EB]">
                {activePub.abstract}
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-4">
                <h4 className="font-mono text-xs tracking-wider text-[#6E1E2B] dark:text-[#D4AF6A]">
                  BibTeX Citation
                </h4>
                <button
                  type="button"
                  onClick={() => handleCopyBibtex(activePub.bibtex)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#DFD8CC] dark:border-[#2E2A26] hover:border-[#6E1E2B] dark:hover:border-[#D4AF6A] transition-colors cursor-pointer"
                >
                  {copiedBibtex ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy BibTeX</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-4 bg-[#F3EFE7] dark:bg-[#121110] border border-[#DFD8CC] dark:border-[#2E2A26] font-mono text-xs overflow-x-auto text-[#1C1917] dark:text-[#F5F2EB]">
                {activePub.bibtex}
              </pre>
            </div>

            <div className="pt-2 flex justify-end">
              <a
                href={activePub.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#6E1E2B] dark:bg-[#C85A6B] text-[#FBF9F5] dark:text-[#121110] text-xs font-medium hover:opacity-90 transition-opacity"
              >
                <span>{activePub.externalLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </EditorialModal>
    </>
  );
}
