export interface TrajectoryTab {
  id: 'background' | 'approach' | 'journey';
  label: string;
  heading: string;
  paragraphs: string[];
  highlights: string[];
}

export interface ExpertiseDomain {
  numeral: string;
  category: string;
  title: string;
  summary: string;
  topics: string[];
}

export interface TeachingPillar {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  methodology: string;
}

export interface ResearchTheme {
  id: string;
  code: string;
  title: string;
  period: string;
  summary: string;
  keyQuestions: string[];
  methodology: string;
  seminarNote: string;
}

export interface PublicationItem {
  id: string;
  year: string;
  category: 'Monographs' | 'Journal Articles' | 'Symposium Papers';
  title: string;
  venue: string;
  coAuthors?: string;
  description: string;
  abstract: string;
  bibtex: string;
  externalUrl: string;
  externalLabel: string;
}

export interface TimelineEntry {
  id: string;
  type: 'appointment' | 'honour';
  period: string;
  role: string;
  institution: string;
  location: string;
  detail: string;
}

export interface CourseMaterial {
  id: string;
  code: string;
  category: 'Lecture Notes' | 'Syllabi' | 'Reading Lists';
  title: string;
  term: string;
  format: string;
  overview: string;
  modules: string[];
}

export interface AnnouncementItem {
  id: string;
  date: string;
  title: string;
  detail: string;
}

export interface EducationalLink {
  title: string;
  source: string;
  description: string;
  url: string;
}

export interface NewsItem {
  id: string;
  tier: 'lead' | 'feature' | 'brief';
  category: string;
  date: string;
  location: string;
  title: string;
  excerpt: string;
  fullText: string[];
}

export const PROFESSOR_PROFILE = {
  name: 'Prof. Ananya Deshmukh',
  shortName: 'Ananya Deshmukh',
  honorificTitle: 'Chair of Computational Humanities & Systems Philosophy',
  department: 'Department of Interdisciplinary Studies & Engineering Ethics',
  institution: 'Sample Academic & Research Portfolio',
  notice:
    'Demonstration Profile — All academic titles, publications, course materials, and contact records below represent structured sample content.',
  sampleEmail: 'a.deshmukh@sample-academic.edu.in',
  officeLocation: 'Room 304, Heritage Humanities Wing · Sample Campus',
  officeHours: 'Tuesdays & Thursdays, 14:30 – 16:30 IST (By Prior Appointment)',
};

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'research', label: 'Research' },
  { id: 'publications', label: 'Publications' },
  { id: 'teaching', label: 'Teaching' },
  { id: 'cv', label: 'CV' },
  { id: 'news', label: 'News' },
  { id: 'contact', label: 'Contact' },
] as const;

export const HERO_CONTENT = {
  kicker: 'Scholarly Monograph & Academic Archive · Sample Portfolio',
  headline: 'Prof. Ananya Deshmukh',
  subtitle:
    'Chair of Computational Humanities & Systems Philosophy — exploring how ethical reasoning, archival memory, and engineered systems shape human knowledge.',
  figureCaption: 'Fig. 01 — Grand Reading Room, Archival Architecture Study.',
};

export const TRAJECTORY_TABS: TrajectoryTab[] = [
  {
    id: 'background',
    label: 'Academic Background',
    heading: 'Foundations in Philosophy & Computational Systems',
    paragraphs: [
      'In this demonstration profile, Prof. Ananya Deshmukh bridges formal systems engineering with humanistic inquiry. Her foundational scholarship examines how mathematical abstraction, historical archives, and civic institutions co-evolve across technological transitions.',
      'Trained across classical philosophy of science and modern computational logic, her early doctoral thesis investigated epistemic accountability in automated decision architectures.',
    ],
    highlights: [
      'Ph.D. in Systems Philosophy & Knowledge Engineering (Sample Doctoral Record)',
      'M.Tech. in Computer Science & Formal Methods (Sample Postgraduate Record)',
      'Postdoctoral Research Fellowship in Digital Archival Ethics',
    ],
  },
  {
    id: 'approach',
    label: 'Teaching Approach',
    heading: 'Socratic Rigor Meets Studio Practice',
    paragraphs: [
      'Her classroom pedagogy treats every technical artefact as an argument written in code and material form. Seminars pair primary philosophical texts with live architectural critiques and collaborative prototyping.',
      'Students are encouraged to trace historical precedent alongside contemporary engineering constraints, developing both analytical precision and ethical discernment.',
    ],
    highlights: [
      'Small-group seminar critiques limited to deep primary-text reading',
      'Cross-disciplinary design labs connecting engineering undergraduates and humanities fellows',
      'Structured open-office mentorship for thesis formulation and academic writing',
    ],
  },
  {
    id: 'journey',
    label: 'Academic Journey',
    heading: 'Sixteen Years Across Research & Mentorship',
    paragraphs: [
      'Over a decade and a half of sample academic service, she has convened interdisciplinary reading circles, established open-access syllabus repositories, and mentored emerging scholars toward peer-reviewed publication.',
      'Her ongoing institutional work focuses on fostering thoughtful dialogue between engineering incubation centres, archival libraries, and public policy forums.',
    ],
    highlights: [
      '16+ years of sample university teaching and curriculum architecture',
      'Founding Convenor of the Interdisciplinary Systems Colloquium',
      'Advisor to undergraduate innovation and research incubation cohorts',
    ],
  },
];

export const EXPERTISE_DOMAINS: ExpertiseDomain[] = [
  {
    numeral: 'I',
    category: 'Core Discipline',
    title: 'Computational Humanities & Epistemology',
    summary:
      'Investigating how archival indexing, knowledge graphs, and interpretive software reshape historical and humanistic scholarship.',
    topics: [
      'Digital Hermeneutics',
      'Knowledge Representation',
      'Archival Provenance Systems',
      'Critical Code Studies',
    ],
  },
  {
    numeral: 'II',
    category: 'Applied Specialisation',
    title: 'Engineering Ethics & Civic Systems',
    summary:
      'Formulating governance frameworks and accountability protocols for high-stakes socio-technical infrastructure.',
    topics: [
      'Algorithmic Accountability',
      'Value-Sensitive Design',
      'Institutional Trust',
      'Public-Interest Computing',
    ],
  },
  {
    numeral: 'III',
    category: 'Foundational Theory',
    title: 'Philosophy of Logic & Formal Modelling',
    summary:
      'Examining the limits of formalisation, semantic ambiguity, and normative reasoning inside automated inference pipelines.',
    topics: [
      'Deontic Logic',
      'Epistemic Limits of Models',
      'Philosophy of Computation',
      'Causal Interpretability',
    ],
  },
  {
    numeral: 'IV',
    category: 'Pedagogical Practice',
    title: 'Interdisciplinary Curriculum Architecture',
    summary:
      'Designing studio-seminar hybrids that train engineers in civic ethics and humanities scholars in computational literacy.',
    topics: [
      'Socratic Technical Seminars',
      'Thesis Mentorship',
      'Open Syllabus Design',
      'Capstone Critique Methodologies',
    ],
  },
];

export const TEACHING_PILLARS: TeachingPillar[] = [
  {
    index: '01',
    title: 'Inquiry-Driven Seminars',
    subtitle: 'Primary Sources Before Textbooks',
    description:
      'Every syllabus begins with foundational papers, archival letters, and original technical specifications rather than pre-digested summaries.',
    methodology:
      'Weekly 90-minute roundtables structured around student-authored précis memos and constructive peer cross-examination.',
  },
  {
    index: '02',
    title: 'Socratic Mentorship',
    subtitle: 'Cultivating Independent Judgment',
    description:
      'Mentorship emphasizes formulating the right research question before committing to an implementation or analytical framework.',
    methodology:
      'Bi-weekly individual thesis clinics focusing on argument clarity, citation ethics, and falsifiable problem statements.',
  },
  {
    index: '03',
    title: 'Applied Ethics Studio',
    subtitle: 'From Theory to Architectural Trade-Offs',
    description:
      'Students audit real-world software specifications to uncover implicit value assumptions around privacy, fairness, and accessibility.',
    methodology:
      'Team-based design reviews pairing technical architecture diagrams with structured ethical impact dossiers.',
  },
  {
    index: '04',
    title: 'Open Archival Learning',
    subtitle: 'Scholarship as Shared Stewardship',
    description:
      'Course notes, annotated bibliographies, and seminar synthesis briefs are archived openly to support wider student cohorts.',
    methodology:
      'End-of-term student symposium where cohorts publish curated open-access reading guides for incoming scholars.',
  },
];

export const RESEARCH_THEMES: ResearchTheme[] = [
  {
    id: 'epistemology',
    code: 'THEME 01',
    title: 'Algorithmic Epistemology & Interpretability',
    period: 'Ongoing · 2023 – Present',
    summary:
      'Examines what counts as warranted justification when complex computational models assist scientific discovery and civic decision-making.',
    keyQuestions: [
      'When does statistical correlation cease to constitute an intelligible explanation for domain experts?',
      'How can epistemic provenance be preserved across multi-stage data curation pipelines?',
      'What institutional standards distinguish genuine interpretability from post-hoc narrative plausibility?',
    ],
    methodology:
      'Combines philosophical conceptual analysis with empirical audits of clinical and academic decision-support benchmarks.',
    seminarNote: 'Core reading group meets Wednesdays at 16:00 in the Heritage Seminar Room.',
  },
  {
    id: 'civic-systems',
    code: 'THEME 02',
    title: 'Civic Infrastructure & Ethical Governance',
    period: 'Ongoing · 2022 – Present',
    summary:
      'Explores participatory governance models for municipal digital infrastructure, public archives, and university innovation ecosystems.',
    keyQuestions: [
      'How should public-interest engineering teams document normative trade-offs during early system specification?',
      'What accountability mechanisms protect marginalised communities from silent automation errors?',
    ],
    methodology:
      'Field case studies, stakeholder workshops, and comparative institutional policy synthesis.',
    seminarNote: 'Collaborative monograph draft scheduled for open peer review in Autumn.',
  },
  {
    id: 'archival',
    code: 'THEME 03',
    title: 'Digital Archival Memory & Cultural Preservation',
    period: 'Active · 2021 – Present',
    summary:
      'Develops resilient metadata standards and human-centred interfaces for digitising fragile regional manuscripts and academic collections.',
    keyQuestions: [
      'How do archival classification schemas silently privilege certain historical voices over others?',
      'Can minimal-compute, static archival formats guarantee century-scale legibility?',
    ],
    methodology:
      'Interdisciplinary collaboration with university librarians, paleographers, and front-end preservationists.',
    seminarNote: 'Sample exhibition prototype hosted with the Department Reading Room.',
  },
  {
    id: 'pedagogy',
    code: 'THEME 04',
    title: 'Humanistic Pedagogy for Engineering Cohorts',
    period: 'Active · 2020 – Present',
    summary:
      'Assesses how studio-based philosophical inquiry improves long-term ethical reasoning and technical communication among undergraduate engineers.',
    keyQuestions: [
      'Which pedagogical interventions meaningfully bridge abstract ethics codes and everyday engineering choices?',
      'How do reflective writing studios influence capstone design quality?',
    ],
    methodology:
      'Longitudinal cohort reflections, rubric evaluations, and open curriculum field trials.',
    seminarNote: 'Sample syllabus modules available below in the Student Corner.',
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: 'pub-1',
    year: '2025',
    category: 'Monographs',
    title: 'The Architecture of Warrant: Reason, Archive, and Computational Form',
    venue: 'Sample University Monograph Series (Demonstration Press)',
    description:
      'A book-length inquiry into how formal notation, archival classification, and contemporary software systems jointly shape epistemic authority.',
    abstract:
      'This demonstration monograph traces a century-long arc from nineteenth-century bibliographic classification to contemporary algorithmic inference. Across seven chapters, it argues that computational tools never operate as neutral conduits of knowledge; rather, their data schemas and interface affordances encode commitments about what counts as evidence, authorship, and public reason.',
    bibtex: `@book{deshmukh2025warrant,
  author    = {Deshmukh, Ananya},
  title     = {The Architecture of Warrant: Reason, Archive, and Computational Form},
  publisher = {Sample University Monograph Series},
  year      = {2025},
  note      = {Sample Demonstration Entry}
}`,
    externalUrl: 'https://scholar.google.com/',
    externalLabel: 'View Scholarly Index',
  },
  {
    id: 'pub-2',
    year: '2024',
    category: 'Journal Articles',
    title: 'Epistemic Provenance in Automated Research Workflows',
    venue: 'Journal of Systems & Epistemology · Vol. 18, No. 2',
    coAuthors: 'with R. Kulkarni (Sample Co-Author)',
    description:
      'Proposes a three-tier provenance ledger for tracing interpretive assumptions across computational humanities pipelines.',
    abstract:
      'When automated summarisation and retrieval systems mediate literature reviews, subtle transformations in terminology and weighting can obscure primary evidence. This paper introduces an editorial provenance specification that pairs every computational output with human-verifiable source anchors and uncertainty notes.',
    bibtex: `@article{deshmukh2024provenance,
  author  = {Deshmukh, Ananya and Kulkarni, R.},
  title   = {Epistemic Provenance in Automated Research Workflows},
  journal = {Journal of Systems \\& Epistemology},
  year    = {2024},
  volume  = {18},
  number  = {2}
}`,
    externalUrl: 'https://arxiv.org/',
    externalLabel: 'Browse Preprint Archive',
  },
  {
    id: 'pub-3',
    year: '2023',
    category: 'Journal Articles',
    title: 'Against Frictionless Governance: Designing Deliberative Delays in Civic Software',
    venue: 'Ethics & Civic Architecture Quarterly · Vol. 11',
    description:
      'Argues that intentional procedural friction in public-sector interfaces safeguards due process and human oversight.',
    abstract:
      'Modern interface engineering prizes minimal latency and one-click resolution. Yet in civic administration—from academic appeals to municipal permitting—excessive frictionlessness strips citizens and reviewers of reflective pause. We outline four deliberative interface patterns that preserve clarity without sacrificing accountability.',
    bibtex: `@article{deshmukh2023friction,
  author  = {Deshmukh, Ananya},
  title   = {Against Frictionless Governance: Designing Deliberative Delays in Civic Software},
  journal = {Ethics \\& Civic Architecture Quarterly},
  year    = {2023},
  volume  = {11}
}`,
    externalUrl: 'https://plato.stanford.edu/',
    externalLabel: 'Reference Archive',
  },
  {
    id: 'pub-4',
    year: '2022',
    category: 'Symposium Papers',
    title: 'Teaching Engineering Ethics Through Historical Failure Archives',
    venue: 'International Symposium on Technical Pedagogy · Proceedings',
    description:
      'Presents a studio curriculum using primary archival failure reports to cultivate systems-level ethical awareness.',
    abstract:
      'Rather than treating ethics as an isolated compliance checklist at the end of a degree, this paper documents a semester-long seminar in which engineering cohorts reconstruct historical infrastructure failures from primary blueprints, correspondence, and inquiry transcripts.',
    bibtex: `@inproceedings{deshmukh2022pedagogy,
  author    = {Deshmukh, Ananya},
  title     = {Teaching Engineering Ethics Through Historical Failure Archives},
  booktitle = {Proceedings of the International Symposium on Technical Pedagogy},
  year      = {2022}
}`,
    externalUrl: 'https://ocw.mit.edu/',
    externalLabel: 'Open Course Reference',
  },
  {
    id: 'pub-5',
    year: '2020',
    category: 'Journal Articles',
    title: 'Archival Minimalism and the Longevity of Scholarly Web Editions',
    venue: 'Digital Preservation & Editorial Review · Vol. 7',
    description:
      'Evaluates static typographic architectures and low-footprint web assets for century-scale academic publishing.',
    abstract:
      'Scholarly monographs published solely inside dynamic framework stacks frequently suffer link rot and rendering decay within a decade. This study demonstrates how disciplined asset optimisation, semantic markup, and self-contained typographic bundles improve both accessibility and archival durability.',
    bibtex: `@article{deshmukh2020archival,
  author  = {Deshmukh, Ananya},
  title   = {Archival Minimalism and the Longevity of Scholarly Web Editions},
  journal = {Digital Preservation \\& Editorial Review},
  year    = {2020},
  volume  = {7}
}`,
    externalUrl: 'https://archive.org/',
    externalLabel: 'Digital Archive Index',
  },
];

export const EXPERIENCE_STATS = [
  { value: 16, suffix: '+', label: 'Years in Academic Teaching (Sample)' },
  { value: 42, suffix: '', label: 'Sample Scholarly Papers & Essays' },
  { value: 18, suffix: '', label: 'Theses & Dissertations Mentored' },
  { value: 9, suffix: '', label: 'Curriculum & Research Grants' },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'exp-1',
    type: 'appointment',
    period: '2021 – Present',
    role: 'Professor & Chair of Computational Humanities (Sample)',
    institution: 'Department of Interdisciplinary Studies & Engineering Ethics',
    location: 'Sample Campus',
    detail:
      'Leads graduate seminars on algorithmic epistemology, directs the Archival Systems Reading Group, and advises undergraduate incubation teams.',
  },
  {
    id: 'exp-2',
    type: 'appointment',
    period: '2016 – 2021',
    role: 'Associate Professor of Systems Philosophy (Sample)',
    institution: 'School of Engineering & Liberal Arts',
    location: 'Pune Academic District (Sample)',
    detail:
      'Developed the cross-listed Ethics & Architecture Studio and supervised fourteen postgraduate research theses.',
  },
  {
    id: 'exp-3',
    type: 'appointment',
    period: '2012 – 2016',
    role: 'Assistant Professor of Formal Methods & Logic (Sample)',
    institution: 'Institute of Information & Humanities',
    location: 'Sample University',
    detail:
      'Taught foundational courses in discrete logic, philosophy of science, and technical communication.',
  },
  {
    id: 'hon-1',
    type: 'honour',
    period: '2024',
    role: 'Distinguished Teaching & Mentorship Citation (Sample)',
    institution: 'Academic Senate Committee on Pedagogy',
    location: 'Sample Institution',
    detail:
      'Recognised for integrating open archival reading lists with collaborative undergraduate research mentorship.',
  },
  {
    id: 'hon-2',
    type: 'honour',
    period: '2021',
    role: 'Senior Visiting Fellow in Digital Archives (Sample)',
    institution: 'Centre for Editorial & Archival Scholarship',
    location: 'Symposium Fellowship',
    detail:
      'Awarded a semester fellowship to draft the monograph framework on computational provenance.',
  },
  {
    id: 'hon-3',
    type: 'honour',
    period: '2018',
    role: 'Best Interdisciplinary Curriculum Grant (Sample)',
    institution: 'National Higher Education Pedagogical Trust',
    location: 'Curriculum Innovation Award',
    detail:
      'Supported creation of open-access seminar packets linking formal engineering design with civic ethics.',
  },
];

export const COURSE_MATERIALS: CourseMaterial[] = [
  {
    id: 'cm-1',
    code: 'HUM-402',
    category: 'Syllabi',
    title: 'Epistemology of Engineered Systems — Full Seminar Syllabus',
    term: 'Spring Term · Senior & Postgraduate',
    format: '14-Week Reading & Studio Plan',
    overview:
      'Explores how formal models, measurement instruments, and automated decision pipelines establish or erode epistemic trust in public institutions.',
    modules: [
      'Weeks 01–04: Classical Warrant, Formal Logic, and Abstraction Boundaries',
      'Weeks 05–08: Provenance, Dataset Curation, and Archival Bias Audits',
      'Weeks 09–12: Deliberative Interface Design & Accountability Protocols',
      'Weeks 13–14: Capstone Critique Colloquium & Open Monograph Drafts',
    ],
  },
  {
    id: 'cm-2',
    code: 'ETH-310',
    category: 'Lecture Notes',
    title: 'Value-Sensitive Architecture: Lecture Precis I–VI',
    term: 'Autumn Term · Undergraduate Core',
    format: 'Annotated Seminar Notes (Sample)',
    overview:
      'Concise lecture outlines examining privacy-by-design, inclusive accessibility standards, and transparent error recovery in production software.',
    modules: [
      'Lecture I: Why Technical Specifications Are Implicit Moral Arguments',
      'Lecture II: Frictionless UX vs. Deliberative User Consent',
      'Lecture III: Accessibility as Structural Fairness (WCAG & Cognitive Load)',
      'Lecture IV–VI: Case Studies in Civic Infrastructure & Failure Analysis',
    ],
  },
  {
    id: 'cm-3',
    code: 'ARC-205',
    category: 'Reading Lists',
    title: 'Annotated Bibliography: Digital Memory & Archival Practice',
    term: 'Open Resource · All Cohorts',
    format: 'Curated Primary Reading Guide',
    overview:
      'A foundational reading sequence bridging library science, editorial typography, and sustainable static web preservation.',
    modules: [
      'Part A: On Classification, Marginalia, and the Physical Book',
      'Part B: Minimal Computing & Century-Scale Web Longevity',
      'Part C: Ethical Stewardship of Community & Institutional Archives',
    ],
  },
];

export const STUDENT_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann-1',
    date: '18 Dec 2026',
    title: 'Spring Seminar Pre-Registration & Reading Packets Open',
    detail:
      'Students wishing to enrol in HUM-402 may preview the sample syllabus modules above and submit a 250-word statement of interest via the Enquiry Form.',
  },
  {
    id: 'ann-2',
    date: '10 Dec 2026',
    title: 'Undergraduate Incubation & Research Mentorship Slots',
    detail:
      'Extended office hours are scheduled on Thursday afternoons for student teams preparing interdisciplinary prototypes and academic papers.',
  },
  {
    id: 'ann-3',
    date: '02 Dec 2026',
    title: 'Thesis Colloquium Abstract Deadline',
    detail:
      'Final-year advisees are reminded to circulate draft methodology sections 48 hours prior to the reading group session.',
  },
];

export const EDUCATIONAL_LINKS: EducationalLink[] = [
  {
    title: 'Stanford Encyclopedia of Philosophy',
    source: 'plato.stanford.edu',
    description: 'Peer-reviewed open-access reference entries on logic, ethics, and epistemology.',
    url: 'https://plato.stanford.edu/',
  },
  {
    title: 'NPTEL Open Courseware',
    source: 'nptel.ac.in',
    description: 'Comprehensive Indian university lecture series across engineering, humanities, and ethics.',
    url: 'https://nptel.ac.in/',
  },
  {
    title: 'MIT OpenCourseWare',
    source: 'ocw.mit.edu',
    description: 'Open syllabi, lecture notes, and seminar reading lists across science and philosophy.',
    url: 'https://ocw.mit.edu/',
  },
  {
    title: 'arXiv Scholarly Preprints',
    source: 'arxiv.org',
    description: 'Open distribution archive for computer science, formal logic, and interdisciplinary papers.',
    url: 'https://arxiv.org/',
  },
];

export const NEWS_DISPATCHES: NewsItem[] = [
  {
    id: 'news-1',
    tier: 'lead',
    category: 'Keynote & Monograph Dispatch',
    date: 'December 2026',
    location: 'Annual Humanities & Systems Colloquium',
    title: 'Opening Keynote Announced: “Stewardship of Knowledge in an Age of Synthetic Fluency”',
    excerpt:
      'In this upcoming sample keynote address, Prof. Deshmukh examines why slower archival verification, transparent authorship, and disciplined editorial craft remain indispensable to university scholarship.',
    fullText: [
      'As automated text synthesis becomes ubiquitous across classrooms and laboratories, universities face a defining pedagogical question: how do we preserve the habit of slow, accountable reasoning?',
      'In her upcoming colloquium keynote, Prof. Ananya Deshmukh draws on fifteen years of interdisciplinary seminar teaching to propose three concrete archival commitments for contemporary departments: primary-source verification, open methodology ledgers, and collaborative student-faculty publishing.',
      'Following the lecture, a roundtable panel featuring visiting fellows and undergraduate innovators will discuss practical pathways for embedding ethical critique directly inside technical incubation projects.',
    ],
  },
  {
    id: 'news-2',
    tier: 'feature',
    category: 'Workshop',
    date: 'January 2027 (Scheduled)',
    location: 'Heritage Seminar Hall',
    title: 'Winter Studio Workshop: Archival Typography & Minimal Computing',
    excerpt:
      'A two-day hands-on workshop guiding graduate and undergraduate scholars through building lightweight, accessible, century-durable digital editions.',
    fullText: [
      'Participants will examine how typographic hierarchy, semantic HTML, and strict asset optimisation make scholarly publications faster, more accessible, and dramatically easier to preserve.',
      'Open to students across engineering, design, and humanities tracks. No prior web archival experience is required.',
    ],
  },
  {
    id: 'news-3',
    tier: 'feature',
    category: 'Research Update',
    date: 'November 2026',
    location: 'Editorial Archive',
    title: 'New Working Paper Released on Deliberative Delays in Civic Software',
    excerpt:
      'Updated field notes and four interface case studies are now archived under the Selected Publications index for seminar discussion.',
    fullText: [
      'The updated working paper expands earlier findings on civic governance interfaces with new comparative notes from university academic-appeals portals and digital library catalogues.',
      'Readers may inspect the full abstract and BibTeX citation directly in the Publications section.',
    ],
  },
  {
    id: 'news-4',
    tier: 'brief',
    category: 'Announcement',
    date: 'October 2026',
    location: 'Department Office',
    title: 'Call for Spring Reading Group Papers — Epistemology & Design',
    excerpt:
      'Doctoral and senior undergraduate researchers are invited to propose 20-minute seminar presentations for the Spring term.',
    fullText: [
      'Submissions of 300-word abstracts covering formal methods, civic technology, or archival preservation may be routed through the Contact enquiry form.',
    ],
  },
];
