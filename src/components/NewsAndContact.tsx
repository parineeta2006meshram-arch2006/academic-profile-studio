import { FormEvent, useState } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, ArrowRight, Check, CheckCircle2, Copy, Mail, MapPin, Clock } from 'lucide-react';
import { NEWS_DISPATCHES, NewsItem, PROFESSOR_PROFILE } from '../data/portfolioData';
import EditorialModal from './EditorialModal';

interface FormState {
  name: string;
  email: string;
  category: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  category: 'Research Collaboration',
  subject: '',
  message: '',
};

export default function NewsAndContact() {
  const [activeNews, setActiveNews] = useState<NewsItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<FormState | null>(null);

  const leadNews = NEWS_DISPATCHES.find((n) => n.tier === 'lead') ?? NEWS_DISPATCHES[0];
  const secondaryNews = NEWS_DISPATCHES.filter((n) => n.id !== leadNews.id);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFESSOR_PROFILE.sampleEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      next.email = 'Please provide a valid institutional or personal email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 4) {
      next.subject = 'Please enter a brief subject for your enquiry.';
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      next.message = 'Please include a message of at least 15 characters.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedRecord({ ...form });
    setForm(INITIAL_FORM);
  };

  return (
    <>
      {/* 08 · News & Updates (3-Tier Broadsheet Layout) */}
      <section
        id="news"
        className="py-20 sm:py-28 bg-[#F3EFE7] dark:bg-[#1A1816] border-b border-[#DFD8CC] dark:border-[#2E2A26]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#DFD8CC] dark:border-[#2E2A26]">
            <div>
              <p className="font-mono text-xs tracking-wider text-[#6E1E2B] dark:text-[#D4AF6A] mb-2">
                08 · News &amp; Scholarly Dispatches
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#1C1917] dark:text-[#F5F2EB]">
                Events, Workshops &amp; Academic Updates
              </h2>
            </div>
            <p className="font-mono text-xs text-[#78716C] dark:text-[#8A8278]">
              Sample Editorial Chronicle · 2026–2027
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Tier 1: Lead Dispatch */}
            <motion.article
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 p-7 sm:p-10 bg-[#FBF9F5] dark:bg-[#121110] border border-[#DFD8CC] dark:border-[#2E2A26] flex flex-col justify-between gap-8"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#6E1E2B] dark:text-[#D4AF6A]">
                  <span>{leadNews.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#78716C] dark:text-[#8A8278]">{leadNews.date}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#78716C] dark:text-[#8A8278]">{leadNews.location}</span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl font-medium leading-tight text-[#1C1917] dark:text-[#F5F2EB]">
                  {leadNews.title}
                </h3>

                <p className="text-base leading-relaxed text-[#57534E] dark:text-[#B8B1A6]">
                  {leadNews.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-[#DFD8CC] dark:border-[#2E2A26] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setActiveNews(leadNews)}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#6E1E2B] dark:text-[#D4AF6A] hover:underline underline-offset-4 cursor-pointer"
                >
                  <span>Read Full Dispatch</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <span className="font-mono text-[11px] text-[#78716C] dark:text-[#8A8278]">
                  Lead Notice
                </span>
              </div>
            </motion.article>

            {/* Tier 2 & 3: Workshops, Research Updates & Announcements */}
            <div className="lg:col-span-5 divide-y divide-[#DFD8CC] dark:divide-[#2E2A26] border-y border-[#DFD8CC] dark:border-[#2E2A26] flex flex-col justify-between">
              {secondaryNews.map((item) => (
                <article key={item.id} className="py-6 first:pt-2 last:pb-2 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#6E1E2B] dark:text-[#D4AF6A]">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#78716C] dark:text-[#8A8278]">{item.date}</span>
                  </div>

                  <h3 className="font-serif text-2xl font-medium leading-snug text-[#1C1917] dark:text-[#F5F2EB]">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#57534E] dark:text-[#B8B1A6]">
                    {item.excerpt}
                  </p>

                  <button
                    type="button"
                    onClick={() => setActiveNews(item)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1C1917] dark:text-[#F5F2EB] hover:text-[#6E1E2B] dark:hover:text-[#D4AF6A] transition-colors pt-1 cursor-pointer"
                  >
                    <span>Read Note</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 09 · Contact & Academic Enquiry */}
      <section
        id="contact"
        className="py-20 sm:py-28 bg-[#FBF9F5] dark:bg-[#121110] border-b border-[#DFD8CC] dark:border-[#2E2A26]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left 5 Cols: Sample Office & Consultation Details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <p className="font-mono text-xs tracking-wider text-[#6E1E2B] dark:text-[#D4AF6A]">
                  09 · Academic Correspondence
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#1C1917] dark:text-[#F5F2EB]">
                  Office Hours &amp; Enquiries
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#57534E] dark:text-[#B8B1A6]">
                  For seminar reading packets, thesis supervision enquiries, workshop invitations, or
                  collaborative research proposals, please use the structured enquiry form.
                </p>
              </div>

              <div className="p-6 bg-[#F3EFE7] dark:bg-[#1A1816] border border-[#DFD8CC] dark:border-[#2E2A26] space-y-5">
                <p className="font-mono text-[11px] tracking-wider text-[#6E1E2B] dark:text-[#D4AF6A]">
                  Sample Contact Directory
                </p>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 mt-0.5 shrink-0 text-[#6E1E2B] dark:text-[#D4AF6A]" />
                    <div className="space-y-1.5 min-w-0">
                      <p className="text-xs text-[#78716C] dark:text-[#8A8278]">
                        Institutional Correspondence (Sample)
                      </p>
                      <p className="font-mono text-xs sm:text-sm text-[#1C1917] dark:text-[#F5F2EB] break-all">
                        {PROFESSOR_PROFILE.sampleEmail}
                      </p>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6E1E2B] dark:text-[#D4AF6A] hover:underline underline-offset-4 cursor-pointer"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Address copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy email address</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-3 border-t border-[#DFD8CC] dark:border-[#2E2A26]">
                    <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#6E1E2B] dark:text-[#D4AF6A]" />
                    <div>
                      <p className="text-xs text-[#78716C] dark:text-[#8A8278]">
                        Faculty Office (Sample Location)
                      </p>
                      <p className="text-sm text-[#1C1917] dark:text-[#F5F2EB]">
                        {PROFESSOR_PROFILE.officeLocation}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-3 border-t border-[#DFD8CC] dark:border-[#2E2A26]">
                    <Clock className="w-4 h-4 mt-0.5 shrink-0 text-[#6E1E2B] dark:text-[#D4AF6A]" />
                    <div>
                      <p className="text-xs text-[#78716C] dark:text-[#8A8278]">
                        Student Consultation Hours
                      </p>
                      <p className="text-sm text-[#1C1917] dark:text-[#F5F2EB]">
                        {PROFESSOR_PROFILE.officeHours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 7 Cols: Validated Academic Enquiry Form */}
            <div className="lg:col-span-7 p-6 sm:p-10 bg-[#F3EFE7] dark:bg-[#1A1816] border border-[#DFD8CC] dark:border-[#2E2A26]">
              {submittedRecord ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-8 space-y-6"
                  role="status"
                  aria-live="polite"
                >
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2 className="w-6 h-6 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div className="space-y-2">
                      <h3 className="font-serif text-3xl font-medium text-[#1C1917] dark:text-[#F5F2EB]">
                        Enquiry Recorded (Demonstration Mode)
                      </h3>
                      <p className="text-sm leading-relaxed text-[#57534E] dark:text-[#B8B1A6]">
                        Thank you, <span className="font-medium text-[#1C1917] dark:text-[#F5F2EB]">{submittedRecord.name}</span>.
                        Your message regarding <span className="italic">“{submittedRecord.subject}”</span> under{' '}
                        {submittedRecord.category} has been validated and prepared for sample academic correspondence.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-[#FBF9F5] dark:bg-[#121110] border border-[#DFD8CC] dark:border-[#2E2A26] text-xs space-y-1 text-[#57534E] dark:text-[#B8B1A6]">
                    <p>
                      <span className="font-medium text-[#1C1917] dark:text-[#F5F2EB]">Reply Address:</span>{' '}
                      {submittedRecord.email}
                    </p>
                    <p>
                      <span className="font-medium text-[#1C1917] dark:text-[#F5F2EB]">Category:</span>{' '}
                      {submittedRecord.category}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="px-5 py-2.5 bg-[#6E1E2B] dark:bg-[#C85A6B] text-[#FBF9F5] dark:text-[#121110] text-xs font-medium cursor-pointer"
                  >
                    Compose Another Enquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="pb-4 border-b border-[#DFD8CC] dark:border-[#2E2A26]">
                    <h3 className="font-serif text-2xl font-medium text-[#1C1917] dark:text-[#F5F2EB]">
                      Send an Academic Enquiry
                    </h3>
                    <p className="text-xs text-[#78716C] dark:text-[#8A8278] mt-1">
                      All fields marked with * are required. Client-side validation runs prior to confirmation.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-xs font-medium text-[#1C1917] dark:text-[#F5F2EB] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="e.g. Aarav Kulkarni"
                        aria-invalid={Boolean(errors.name)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] dark:bg-[#121110] border border-[#DFD8CC] dark:border-[#2E2A26] text-[#1C1917] dark:text-[#F5F2EB] placeholder:text-[#78716C]/70"
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9A1B2B] dark:text-[#F28B99]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-xs font-medium text-[#1C1917] dark:text-[#F5F2EB] mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="enquiry-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="name@institution.edu"
                        aria-invalid={Boolean(errors.email)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] dark:bg-[#121110] border border-[#DFD8CC] dark:border-[#2E2A26] text-[#1C1917] dark:text-[#F5F2EB] placeholder:text-[#78716C]/70"
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9A1B2B] dark:text-[#F28B99]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="enquiry-category"
                        className="block text-xs font-medium text-[#1C1917] dark:text-[#F5F2EB] mb-2"
                      >
                        Enquiry Category
                      </label>
                      <select
                        id="enquiry-category"
                        value={form.category}
                        onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] dark:bg-[#121110] border border-[#DFD8CC] dark:border-[#2E2A26] text-[#1C1917] dark:text-[#F5F2EB]"
                      >
                        <option value="Research Collaboration">Research Collaboration</option>
                        <option value="Student Mentorship & Thesis">Student Mentorship &amp; Thesis</option>
                        <option value="Seminar & Keynote Invitation">Seminar &amp; Keynote Invitation</option>
                        <option value="Course Materials & Office Hours">Course Materials &amp; Office Hours</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-subject"
                        className="block text-xs font-medium text-[#1C1917] dark:text-[#F5F2EB] mb-2"
                      >
                        Subject *
                      </label>
                      <input
                        id="enquiry-subject"
                        type="text"
                        value={form.subject}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, subject: e.target.value }));
                          if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                        }}
                        placeholder="Brief subject line"
                        aria-invalid={Boolean(errors.subject)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] dark:bg-[#121110] border border-[#DFD8CC] dark:border-[#2E2A26] text-[#1C1917] dark:text-[#F5F2EB] placeholder:text-[#78716C]/70"
                      />
                      {errors.subject && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9A1B2B] dark:text-[#F28B99]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.subject}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-xs font-medium text-[#1C1917] dark:text-[#F5F2EB] mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Outline your research question, seminar enquiry, or proposed meeting topic..."
                      aria-invalid={Boolean(errors.message)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] dark:bg-[#121110] border border-[#DFD8CC] dark:border-[#2E2A26] text-[#1C1917] dark:text-[#F5F2EB] placeholder:text-[#78716C]/70 resize-y"
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9A1B2B] dark:text-[#F28B99]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-2">
                    <span className="text-xs text-[#78716C] dark:text-[#8A8278]">
                      Demonstration form — no external email transmitted.
                    </span>
                    <button
                      type="submit"
                      className="px-6 py-3 bg-[#6E1E2B] dark:bg-[#C85A6B] text-[#FBF9F5] dark:text-[#121110] text-xs font-medium tracking-wide hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Submit Enquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* News Dispatch Reader Modal */}
      <EditorialModal
        isOpen={Boolean(activeNews)}
        onClose={() => setActiveNews(null)}
        kicker={
          activeNews
            ? `${activeNews.category} · ${activeNews.date} · ${activeNews.location}`
            : ''
        }
        title={activeNews?.title ?? ''}
      >
        {activeNews && (
          <div className="space-y-4">
            {activeNews.fullText.map((paragraph, i) => (
              <p
                key={i}
                className="text-sm sm:text-[15px] leading-relaxed text-[#1C1917] dark:text-[#F5F2EB]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        )}
      </EditorialModal>
    </>
  );
}
