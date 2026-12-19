'use client';
import React, { useState, useMemo, useRef } from 'react';
import {
  Home,
  Briefcase,
  GraduationCap,
  Calendar,
  Mail,
  Building2,
  Search,
  Bookmark,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Highlighter,
  ChevronRight,
  X,
  Check,
  Clock,
  MapPin,
  DollarSign,
  ShieldCheck,
  Info,
  MessageSquare,
  SlidersHorizontal,
  ArrowLeft,
  Sparkles,
  Copy,
  CheckCheck,
} from 'lucide-react';

// ============================================================================
// CONSTANTS & MOCK DATA (100% Fictional Companies, Recruiters, & Student Data)
// ============================================================================

const ALL_SKILLS = ['TypeScript', 'React', 'Python', 'C++', 'PostgreSQL', 'Go', 'Rust'];

const INITIAL_PROFILE = {
  name: 'Maya Chen',
  school: 'Pacific Coast University',
  major: 'Computer Science & Math',
  gradTerm: 'Spring 2028',
  workAuth: 'US Citizen',
  calendar: 'Quarter System', // Finals end Jun 10
  skills: ['TypeScript', 'React', 'Python', 'C++', 'PostgreSQL'],
  interviewPref: 'Prefer Practical / Project Deep-Dive',
};

// Day-of-year helper for simple deterministic calendar comparison (2027)
// May 15 = 135, May 26 = 146, Jun 1 = 152, Jun 10 = 161, Jun 14 = 165, Jun 15 = 166, Jun 21 = 172
const CALENDAR_FINALS_END = {
  'Quarter System': { label: 'Jun 10', dayOfYear: 161, detail: 'Finals Jun 7–10' },
  'Semester System': { label: 'May 15', dayOfYear: 135, detail: 'Ends May 15' },
};

const JOBS_DATA = [
  {
    id: 'kestrel-aerospace',
    company: 'Kestrel Aerospace Labs',
    monogram: 'KA',
    brandBg: 'bg-slate-900',
    brandText: 'text-[#D3FB52]',
    title: 'Flight Software & Telemetry Intern',
    location: 'Mountain View, CA',
    locationType: 'On-site · Bay Area',
    pay: '$44/hr',
    posted: 'Posted 2d ago',
    deadline: 'Apply by Mar 15, 2027',
    type: 'Internship',
    recruiter: 'Devon Alvarez, University Programs',
    allowedGradTerms: ['Spring 2027', 'Spring 2028', 'Spring 2029'],
    gradRuleSummary: 'Undergrad juniors, seniors, or sophomores (2027–2029)',
    gradClue: 'Currently pursuing a B.S. in CS, CE, or Applied Math with expected graduation between Spring 2027 and Spring 2029.',
    requiresUSCitizen: true,
    workAuthSummary: 'U.S. Citizenship required (ITAR/aerospace facility)',
    workAuthClue: 'Due to federal aerospace export controls, applicants must be U.S. Citizens.',
    startDateLabel: 'June 15, 2027',
    startDayOfYear: 166,
    calendarClue: 'Our 10-week summer cohort runs June 15 – August 20, 2027 on-site in Mountain View.',
    requiredSkills: ['C++', 'Python'],
    niceToHaveSkills: ['PostgreSQL'],
    interviewCategory: 'project',
    interviewStyleBadge: 'Project Walkthrough · Conversational',
    estimatedHours: '~1.5 hrs total',
    hiringLoop: [
      { step: 1, title: 'Mentor Resume Review', detail: 'Async' },
      { step: 2, title: 'Systems Project Deep-Dive', detail: '45m video' },
      { step: 3, title: 'Team Fit Chat', detail: '30m video' },
    ],
    description: {
      about:
        'Kestrel Aerospace Labs builds autonomous flight-safety instrumentation and real-time ground telemetry software for next-generation regional aircraft. As a Flight Software & Telemetry Intern, you will join our Mission Systems group in Mountain View to design reliable data ingestion tools and verification harnesses.',
      build: [
        'Develop low-latency C++ telemetry decoders and Python validation scripts for simulated avionics feeds.',
        'Extend our automated regression suite to catch timing anomalies and packet drops before hardware-in-the-loop runs.',
        'Collaborate with flight test engineers to surface clear diagnostic dashboards during weekly test campaigns.',
      ],
      requirements: [
        'Currently pursuing a B.S. in CS, CE, or Applied Math with expected graduation between Spring 2027 and Spring 2029.',
        'Strong foundation in C++ and Python on Linux; familiarity with version control and unit testing.',
        'Experience debugging systems-level or data-pipeline projects through coursework or prior internships.',
      ],
      finePrint:
        'Our 10-week summer cohort runs June 15 – August 20, 2027 on-site in Mountain View. Due to federal aerospace export controls, applicants must be U.S. Citizens. We evaluate candidates through a conversational walkthrough of your past engineering projects—no standardized algorithmic coding tests.',
    },
  },
  {
    id: 'vektor-cloud',
    company: 'Vektor Cloud',
    monogram: 'VC',
    brandBg: 'bg-indigo-950',
    brandText: 'text-indigo-200',
    title: 'Software Engineer Intern, AI Infrastructure',
    location: 'Remote (United States)',
    locationType: 'Remote',
    pay: '$48/hr',
    posted: 'Posted 4d ago',
    deadline: 'Apply by Feb 28, 2027',
    type: 'Internship',
    recruiter: 'Tessa Lindholm, Technical Recruiting',
    allowedGradTerms: ['Spring 2027'],
    gradRuleSummary: 'Spring 2027 final-semester grads only (immediate FT conversion)',
    gradClue: 'Must be a Spring 2027 graduate available for immediate full-time conversion following the term.',
    requiresUSCitizen: false,
    workAuthSummary: 'Open to U.S. work authorization & F-1 CPT/OPT',
    workAuthClue: 'Vektor Cloud supports F-1 CPT/OPT work authorization for U.S.-based interns.',
    startDateLabel: 'June 14, 2027',
    startDayOfYear: 165,
    calendarClue: 'Target start date is June 14, 2027 with flexible remote onboarding.',
    requiredSkills: ['Python', 'TypeScript', 'PostgreSQL'],
    niceToHaveSkills: ['Go'],
    interviewCategory: 'practical',
    interviewStyleBadge: 'Practical Build · Project Deep-Dive',
    estimatedHours: '~2.5 hrs total',
    hiringLoop: [
      { step: 1, title: 'Recruiter Screen', detail: '20m' },
      { step: 2, title: 'Practical API Build (AI Allowed)', detail: '60m' },
      { step: 3, title: 'Architecture Review', detail: '45m' },
    ],
    description: {
      about:
        'Vektor Cloud powers managed compute clusters and orchestration pipelines for engineering simulation teams. You will work directly with our AI Infrastructure squad to build agentic job-scheduling workflows and observability tooling.',
      build: [
        'Ship Python and TypeScript services that validate user-submitted compute manifests before cluster dispatch.',
        'Optimize PostgreSQL metadata queries powering real-time job status views across thousands of concurrent runs.',
        'Instrument deterministic fallback checks for LLM-assisted configuration recommendations.',
      ],
      requirements: [
        'Hands-on experience building full-stack or backend services with Python, TypeScript, and relational databases.',
        'Comfort reading API documentation, writing clean integration tests, and shipping iteratively.',
        'Interest in cloud infrastructure, developer tooling, or applied AI reliability.',
      ],
      finePrint:
        'Target start date is June 14, 2027 with flexible remote onboarding. Vektor Cloud supports F-1 CPT/OPT work authorization for U.S.-based interns. Note on eligibility: Because this role is budgeted as a direct-conversion pipeline, applicants Must be a Spring 2027 graduate available for immediate full-time conversion following the term.',
    },
  },
  {
    id: 'solstice-pay',
    company: 'Solstice Pay',
    monogram: 'SP',
    brandBg: 'bg-emerald-950',
    brandText: 'text-[#D3FB52]',
    title: 'Full-Stack Product Engineering Intern',
    location: 'San Francisco, CA',
    locationType: 'Hybrid · Bay Area',
    pay: '$49/hr',
    posted: 'Posted 1d ago',
    deadline: 'Apply by Apr 1, 2027',
    type: 'Internship',
    recruiter: 'Marcus Osei, Early Careers',
    allowedGradTerms: ['Spring 2027', 'Spring 2028'],
    gradRuleSummary: 'Graduating Spring 2027 or Spring 2028',
    gradClue: 'Enrolled in an undergraduate CS or related program graduating between Spring 2027 and Spring 2028.',
    requiresUSCitizen: false,
    workAuthSummary: 'Open to all U.S. work authorizations',
    workAuthClue: 'We welcome candidates with any valid U.S. work authorization, including CPT.',
    startDateLabel: 'June 1, 2027',
    startDayOfYear: 152,
    calendarClue: 'Our unified Summer 2027 intern orientation kicks off on-site June 1, 2027 in San Francisco.',
    requiredSkills: ['TypeScript', 'React', 'Python'],
    niceToHaveSkills: ['PostgreSQL'],
    interviewCategory: 'practical',
    interviewStyleBadge: 'Practical Pair Coding (AI Allowed)',
    estimatedHours: '~2.5 hrs total',
    hiringLoop: [
      { step: 1, title: 'Recruiter Intro', detail: '20m' },
      { step: 2, title: 'React/API Pair Session (AI Allowed)', detail: '60m' },
      { step: 3, title: 'Product Engineering Chat', detail: '45m' },
    ],
    description: {
      about:
        'Solstice Pay builds modern treasury and invoice-reconciliation software for small businesses. Our Product Engineering interns own end-to-end user-facing features from Figma spec to production rollout.',
      build: [
        'Build responsive React and TypeScript workflows for multi-currency payout approvals and audit trails.',
        'Design clean Python API endpoints and PostgreSQL schemas to support real-time ledger filtering.',
        'Partner with product designers to polish empty states, keyboard navigation, and accessible UI components.',
      ],
      requirements: [
        'Enrolled in an undergraduate CS or related program graduating between Spring 2027 and Spring 2028.',
        'Demonstrated experience shipping web applications using React, TypeScript, and Python.',
        'Strong product intuition and clear written communication in code reviews.',
      ],
      finePrint:
        'Our unified Summer 2027 intern orientation kicks off on-site June 1, 2027 in San Francisco. We welcome candidates with any valid U.S. work authorization, including CPT. Hybrid schedule is 3 days/week in our SoMa office.',
    },
  },
  {
    id: 'meridian-biosystems',
    company: 'Meridian BioSystems',
    monogram: 'MB',
    brandBg: 'bg-sky-950',
    brandText: 'text-sky-200',
    title: 'Backend Platform Intern',
    location: 'South San Francisco, CA',
    locationType: 'Hybrid · Bay Area',
    pay: '$46/hr',
    posted: 'Posted 5d ago',
    deadline: 'Apply by Mar 20, 2027',
    type: 'Internship',
    recruiter: 'Priya Nair, Campus Recruiting',
    allowedGradTerms: ['Spring 2027', 'Spring 2028'],
    gradRuleSummary: 'Graduating Spring 2027 or Spring 2028',
    gradClue: 'Rising seniors or graduating seniors (Class of 2027 or Class of 2028) pursuing Computer Science or Bioengineering.',
    requiresUSCitizen: false,
    workAuthSummary: 'Open to U.S. work authorization & CPT',
    workAuthClue: 'Sponsorship for F-1 CPT is available for enrolled students.',
    startDateLabel: 'June 21, 2027',
    startDayOfYear: 172,
    calendarClue: 'Summer 2027 internship runs June 21 – August 27, 2027 (quarter-system friendly).',
    requiredSkills: ['Python', 'PostgreSQL'],
    niceToHaveSkills: ['TypeScript'],
    interviewCategory: 'algo',
    interviewStyleBadge: 'Standardized OA + Coding Screen',
    estimatedHours: '~3.5 hrs total',
    hiringLoop: [
      { step: 1, title: 'Automated HackerRank OA', detail: '70m' },
      { step: 2, title: 'Live Data Structures & Algo', detail: '60m' },
      { step: 3, title: 'Hiring Manager Behavioral', detail: '45m' },
    ],
    description: {
      about:
        'Meridian BioSystems accelerates wet-lab assay analysis through cloud data pipelines and structured experiment registries. Join our Platform team in South San Francisco to scale high-throughput lab ingestion APIs.',
      build: [
        'Architect asynchronous Python ingestion workers that parse instrument outputs into normalized PostgreSQL tables.',
        'Improve query latency and indexing strategies for multi-million-row molecular assay datasets.',
        'Write comprehensive automated tests and telemetry alerts for pipeline reliability.',
      ],
      requirements: [
        'Rising seniors or graduating seniors (Class of 2027 or Class of 2028) pursuing Computer Science or Bioengineering.',
        'Strong proficiency in Python and SQL/PostgreSQL data modeling.',
        'Solid grounding in algorithms, complexity analysis, and concurrency fundamentals.',
      ],
      finePrint:
        'Summer 2027 internship runs June 21 – August 27, 2027 (quarter-system friendly). Sponsorship for F-1 CPT is available for enrolled students. Note: All candidates complete a 70-minute online algorithmic assessment followed by a live whiteboard/coderpad algorithms round.',
    },
  },
  {
    id: 'orbitpath-robotics',
    company: 'OrbitPath Robotics',
    monogram: 'OR',
    brandBg: 'bg-zinc-900',
    brandText: 'text-amber-300',
    title: 'Perception & Autonomy Intern',
    location: 'Palo Alto, CA',
    locationType: 'On-site · Bay Area',
    pay: '$45/hr',
    posted: 'Posted 3d ago',
    deadline: 'Apply by Mar 30, 2027',
    type: 'Internship',
    recruiter: 'Hannah Cho, Autonomy Talent',
    allowedGradTerms: ['Spring 2027', 'Spring 2028', 'Spring 2029'],
    gradRuleSummary: 'Undergrads graduating 2027–2029',
    gradClue: 'Open to undergraduate students graduating between Spring 2027 and Spring 2029.',
    requiresUSCitizen: false,
    workAuthSummary: 'Open to all work authorizations (CPT supported)',
    workAuthClue: 'OrbitPath welcomes international students with valid CPT work authorization.',
    startDateLabel: 'June 14, 2027',
    startDayOfYear: 165,
    calendarClue: 'Internship begins June 14, 2027 for 10–12 weeks in Palo Alto.',
    requiredSkills: ['C++', 'Python'],
    niceToHaveSkills: ['React'],
    interviewCategory: 'project',
    interviewStyleBadge: 'Hardware/Project Walkthrough · Conversational',
    estimatedHours: '~1.5 hrs total',
    hiringLoop: [
      { step: 1, title: 'GitHub & Portfolio Review', detail: 'Async' },
      { step: 2, title: 'Autonomy Project Walkthrough', detail: '45m' },
      { step: 3, title: 'Lab Tour & Team Q&A', detail: '30m' },
    ],
    description: {
      about:
        'OrbitPath Robotics develops compact autonomous inspection rovers for warehouse and utility infrastructure. Our Perception & Autonomy interns work side-by-side with robotics engineers to refine obstacle detection and sensor fusion pipelines.',
      build: [
        'Implement C++ and Python sensor-filtering modules for ultrasonic, LiDAR, and camera perception streams.',
        'Build diagnostic replay tools so engineers can inspect edge-case navigation decisions frame by frame.',
        'Benchmark inference latency on embedded Linux hardware in our Palo Alto test arena.',
      ],
      requirements: [
        'Open to undergraduate students graduating between Spring 2027 and Spring 2029.',
        'Hands-on C++ and Python experience; prior embedded, vision, or systems projects strongly preferred.',
        'Curiosity about real-world robotics failure modes and empirical testing.',
      ],
      finePrint:
        'Internship begins June 14, 2027 for 10–12 weeks in Palo Alto. OrbitPath welcomes international students with valid CPT work authorization. Interviews center on walking through a project you built—no timed algorithm rounds.',
    },
  },
  {
    id: 'bramble-ai',
    company: 'Bramble AI',
    monogram: 'BA',
    brandBg: 'bg-neutral-900',
    brandText: 'text-rose-300',
    title: 'Applied Systems Intern',
    location: 'San Francisco, CA',
    locationType: 'On-site · Bay Area',
    pay: '$52/hr',
    posted: 'Posted 6d ago',
    deadline: 'Apply by Feb 20, 2027',
    type: 'Internship',
    recruiter: 'Owen Gallagher, Founding Ops',
    allowedGradTerms: ['Spring 2027', 'Spring 2028'],
    gradRuleSummary: 'Graduating Spring 2027 or Spring 2028',
    gradClue: 'Targeting junior or senior CS/Math undergrads graduating in Spring 2027 or Spring 2028.',
    requiresUSCitizen: true,
    workAuthSummary: 'U.S. Citizenship required (GovCloud compliance)',
    workAuthClue: 'Because our systems deploy into FedRAMP High GovCloud enclaves, U.S. Citizenship is required.',
    startDateLabel: 'May 26, 2027',
    startDayOfYear: 146,
    calendarClue: 'All summer interns start together on May 26, 2027 in our San Francisco office.',
    requiredSkills: ['Go', 'Rust', 'C++'],
    niceToHaveSkills: ['Python', 'PostgreSQL'],
    interviewCategory: 'practical',
    interviewStyleBadge: 'Practical Systems Debug · Project Deep-Dive',
    estimatedHours: '~2 hrs total',
    hiringLoop: [
      { step: 1, title: 'Founder Intro', detail: '20m' },
      { step: 2, title: 'Live Systems Debugging', detail: '60m' },
      { step: 3, title: 'Codebase Architecture Chat', detail: '40m' },
    ],
    description: {
      about:
        'Bramble AI builds high-assurance guardrail proxies and deterministic policy engines for regulated enterprise AI deployments. As an Applied Systems Intern, you will harden our low-latency runtime and policy verifier.',
      build: [
        'Extend our high-throughput Go and Rust proxy layer to enforce structured output schemas with sub-5ms overhead.',
        'Develop C++ benchmark harnesses to stress-test concurrent policy evaluation under burst traffic.',
        'Ship internal Python evaluation scripts that surface policy-bypass edge cases before release.',
      ],
      requirements: [
        'Targeting junior or senior CS/Math undergrads graduating in Spring 2027 or Spring 2028.',
        'Experience with systems languages (Go, Rust, or C++) and strong fundamentals in networking or compilers.',
        'Track record of shipping reliable software in small, fast-moving teams.',
      ],
      finePrint:
        'All summer interns start together on May 26, 2027 in our San Francisco office. Because our systems deploy into FedRAMP High GovCloud enclaves, U.S. Citizenship is required.',
    },
  },
];

// ============================================================================
// DETERMINISTIC ELIGIBILITY & GUARDRAIL ENGINE
// ============================================================================

function evaluateJob(job, profile) {
  // 1. Graduation Window Check
  const gradPass = job.allowedGradTerms.includes(profile.gradTerm);
  const gradCheck = {
    id: 'grad',
    label: 'Graduation Window',
    status: gradPass ? 'pass' : 'fail',
    summary: gradPass
      ? `Matches ${profile.gradTerm} (${job.gradRuleSummary})`
      : `Posting requires ${job.allowedGradTerms.join(' / ')} — your profile is ${profile.gradTerm}`,
    clue: job.gradClue,
    dealbreakerReason: `graduation in ${job.allowedGradTerms.join(' or ')} (your profile is ${profile.gradTerm})`,
  };

  // 2. Work Authorization Check
  const authPass = !job.requiresUSCitizen || profile.workAuth === 'US Citizen';
  const authCheck = {
    id: 'auth',
    label: 'Work Authorization',
    status: authPass ? 'pass' : 'fail',
    summary: authPass
      ? job.requiresUSCitizen
        ? 'U.S. Citizen verified against posting requirement'
        : job.workAuthSummary
      : 'Posting requires U.S. Citizenship — your profile needs F-1 sponsorship',
    clue: job.workAuthClue,
    dealbreakerReason: 'U.S. Citizenship (no sponsorship available for this role)',
  };

  // 3. Academic Calendar Check
  const studentFinals = CALENDAR_FINALS_END[profile.calendar];
  const hasCalendarConflict = job.startDayOfYear < studentFinals.dayOfYear;
  const calendarCheck = {
    id: 'calendar',
    label: 'Academic Calendar',
    status: hasCalendarConflict ? 'warn' : 'pass',
    summary: hasCalendarConflict
      ? `Starts ${job.startDateLabel} — overlaps ${profile.calendar} (${studentFinals.detail})`
      : `Starts ${job.startDateLabel} — clears ${profile.calendar} (${studentFinals.detail})`,
    clue: job.calendarClue,
    hasCalendarConflict,
  };

  // 4. Stack Overlap Check
  const matchedReq = job.requiredSkills.filter((s) => profile.skills.includes(s));
  const missingReq = job.requiredSkills.filter((s) => !profile.skills.includes(s));
  const matchedNice = job.niceToHaveSkills.filter((s) => profile.skills.includes(s));
  const reqRatio = job.requiredSkills.length > 0 ? matchedReq.length / job.requiredSkills.length : 1;
  const stackStatus = reqRatio >= 0.6 ? 'pass' : 'warn';

  const stackCheck = {
    id: 'stack',
    label: 'Stack Overlap',
    status: stackStatus,
    summary:
      missingReq.length === 0
        ? `Matches ${matchedReq.length}/${job.requiredSkills.length} core skills (${matchedReq.join(', ')})${
            matchedNice.length > 0 ? ` + ${matchedNice.join(', ')}` : ''
          }`
        : `Matches ${matchedReq.length}/${job.requiredSkills.length} core (${
            matchedReq.length ? matchedReq.join(', ') : 'None'
          }) · Missing ${missingReq.join(', ')}`,
    matchedReq,
    missingReq,
    matchedNice,
  };

  // 5. Interview Preference Informational Note
  const hasInterviewNote =
    profile.interviewPref === 'Prefer Practical / Project Deep-Dive' && job.interviewCategory === 'algo';

  const checks = [gradCheck, authCheck, calendarCheck, stackCheck];
  const hardFails = checks.filter((c) => c.status === 'fail');
  const warnings = checks.filter((c) => c.status === 'warn');

  let overallStatus = 'pass';
  let verdictLabel = 'Ready to Apply';
  let compactPill = '4/4 Eligible';

  if (hardFails.length > 0) {
    overallStatus = 'fail';
    verdictLabel = 'Likely Auto-Reject';
    compactPill =
      hardFails[0].id === 'grad'
        ? 'Dealbreaker: Grad Year'
        : 'Dealbreaker: Citizenship';
  } else if (warnings.length > 0) {
    overallStatus = 'warn';
    verdictLabel = `Review ${warnings.length} Heads-Up`;
    compactPill =
      warnings.length === 1 && calendarCheck.status === 'warn'
        ? '1 Schedule Warning'
        : `${warnings.length} Soft Warning${warnings.length > 1 ? 's' : ''}`;
  } else if (hasInterviewNote) {
    compactPill = 'Eligible · Coding Screen';
  }

  return {
    checks,
    gradCheck,
    authCheck,
    calendarCheck,
    stackCheck,
    hardFails,
    warnings,
    hasInterviewNote,
    overallStatus,
    verdictLabel,
    compactPill,
  };
}

// Helper to highlight exact clue substrings inside description paragraphs
function HighlightedText({ text, clues, active }) {
  if (!active || !clues || clues.length === 0) return <>{text}</>;

  // Find matching clue in this text block
  const matched = clues.find((c) => c.text && text.includes(c.text));
  if (!matched) return <>{text}</>;

  const parts = text.split(matched.text);
  const highlightClass =
    matched.status === 'fail'
      ? 'bg-rose-100 text-rose-950 ring-1 ring-rose-300 px-1 py-0.5 rounded font-medium'
      : matched.status === 'warn'
      ? 'bg-amber-100 text-amber-950 ring-1 ring-amber-300 px-1 py-0.5 rounded font-medium'
      : 'bg-[#D3FB52]/60 text-[#14151C] ring-1 ring-[#14151C]/20 px-1 py-0.5 rounded font-medium';

  return (
    <>
      {parts.map((part, idx) => (
        <React.Fragment key={idx}>
          {part}
          {idx < parts.length - 1 && (
            <mark className={highlightClass}>
              {matched.text}
            </mark>
          )}
        </React.Fragment>
      ))}
    </>
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [selectedJobId, setSelectedJobId] = useState(JOBS_DATA[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterInternship, setFilterInternship] = useState(true);
  const [filterBayAreaOrRemote, setFilterBayAreaOrRemote] = useState(true);
  const [hideDealbreakers, setHideDealbreakers] = useState(false);

  const [savedJobIds, setSavedJobIds] = useState(['kestrel-aerospace']);
  const [appliedJobIds, setAppliedJobIds] = useState([]);
  const [highlightClues, setHighlightClues] = useState(false);
  const [showFlexibilityNote, setShowFlexibilityNote] = useState(false);
  const [copiedNote, setCopiedNote] = useState(false);

  const [profileDrawerOpen, setProfileDrawerOpen] = useState(false);
  const [dealbreakerModalJob, setDealbreakerModalJob] = useState(null);
  const [softApplyModalJob, setSoftApplyModalJob] = useState(null);
  const [includeFinalsNote, setIncludeFinalsNote] = useState(true);
  const [toast, setToast] = useState(null);
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);

  const finePrintRef = useRef(null);

  // Evaluate all jobs deterministically whenever profile changes
  const evaluatedJobs = useMemo(() => {
    return JOBS_DATA.map((job) => ({
      ...job,
      evalResult: evaluateJob(job, profile),
    }));
  }, [profile]);

  // Filter jobs based on search and filter pills
  const filteredJobs = useMemo(() => {
    return evaluatedJobs.filter((job) => {
      if (hideDealbreakers && job.evalResult.overallStatus === 'fail') {
        return false;
      }
      if (filterInternship && job.type !== 'Internship') {
        return false;
      }
      if (filterBayAreaOrRemote) {
        const loc = job.locationType.toLowerCase();
        if (!loc.includes('bay area') && !loc.includes('remote')) return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const haystack = [
          job.title,
          job.company,
          job.location,
          ...job.requiredSkills,
          ...job.niceToHaveSkills,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [evaluatedJobs, hideDealbreakers, filterInternship, filterBayAreaOrRemote, searchQuery]);

  // Ensure selected job stays valid
  const selectedJob = useMemo(() => {
    const found = filteredJobs.find((j) => j.id === selectedJobId);
    if (found) return found;
    return filteredJobs[0] || evaluatedJobs[0];
  }, [filteredJobs, evaluatedJobs, selectedJobId]);

  const dealbreakerCount = useMemo(
    () => evaluatedJobs.filter((j) => j.evalResult.overallStatus === 'fail').length,
    [evaluatedJobs]
  );

  const showToastMessage = (message, tone = 'success') => {
    setToast({ message, tone });
    setTimeout(() => {
      setToast((prev) => (prev && prev.message === message ? null : prev));
    }, 3600);
  };

  const toggleSave = (jobId) => {
    setSavedJobIds((prev) =>
      prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId]
    );
  };

  const toggleSkill = (skill) => {
    setProfile((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  const handleApplyClick = (job) => {
    if (appliedJobIds.includes(job.id)) return;

    if (job.evalResult.overallStatus === 'fail') {
      setDealbreakerModalJob(job);
      return;
    }

    if (job.evalResult.calendarCheck.hasCalendarConflict) {
      setIncludeFinalsNote(true);
      setSoftApplyModalJob(job);
      return;
    }

    setAppliedJobIds((prev) => [...prev, job.id]);
    showToastMessage(`Application submitted to ${job.company}!`);
  };

  const confirmDealbreakerApply = () => {
    if (!dealbreakerModalJob) return;
    setAppliedJobIds((prev) => [...prev, dealbreakerModalJob.id]);
    showToastMessage(`Submitted to ${dealbreakerModalJob.company} (with eligibility warning).`, 'warn');
    setDealbreakerModalJob(null);
  };

  const jumpToEligibleRoles = () => {
    setDealbreakerModalJob(null);
    setHideDealbreakers(true);
    const firstEligible = evaluatedJobs.find((j) => j.evalResult.overallStatus !== 'fail');
    if (firstEligible) {
      setSelectedJobId(firstEligible.id);
    }
    showToastMessage('Filtered out dealbreakers — showing eligible roles.');
  };

  const confirmSoftApply = () => {
    if (!softApplyModalJob) return;
    setAppliedJobIds((prev) => [...prev, softApplyModalJob.id]);
    showToastMessage(
      includeFinalsNote
        ? `Applied to ${softApplyModalJob.company} with your June 10 finals note attached!`
        : `Application submitted to ${softApplyModalJob.company}!`
    );
    setSoftApplyModalJob(null);
  };

  const handleToggleHighlight = () => {
    const next = !highlightClues;
    setHighlightClues(next);
    if (next && finePrintRef.current) {
      setTimeout(() => {
        finePrintRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 80);
    }
  };

  const flexibilityMessage = `Hi ${selectedJob.recruiter.split(',')[0]}, I'm very excited about the ${selectedJob.title} role at ${selectedJob.company}. My university is on the quarter system and Spring finals wrap up on ${CALENDAR_FINALS_END[profile.calendar].label}—would it be possible to start the following Monday or join orientation remotely during finals week?`;

  const handleCopyNote = () => {
    navigator.clipboard?.writeText(flexibilityMessage);
    setCopiedNote(true);
    setTimeout(() => setCopiedNote(false), 2000);
  };

  const activeClues = [
    { text: selectedJob.gradClue, status: selectedJob.evalResult.gradCheck.status },
    { text: selectedJob.workAuthClue, status: selectedJob.evalResult.authCheck.status },
    { text: selectedJob.calendarClue, status: selectedJob.evalResult.calendarCheck.status },
  ];

  const navItems = [
    { label: 'Home', icon: Home, active: false },
    { label: 'Jobs', icon: Briefcase, active: true },
    { label: 'Career center', icon: GraduationCap, active: false },
    { label: 'Events', icon: Calendar, active: false },
    { label: 'Inbox', icon: Mail, active: false, badge: '3' },
    { label: 'Employers', icon: Building2, active: false },
  ];

  return (
    <div className="min-h-screen bg-[#F7F7F8] text-[#14151C] flex font-sans antialiased selection:bg-[#D3FB52] selection:text-[#14151C]">
      {/* ===================================================================
          LEFT VERTICAL SIDEBAR (Handshake Student Chrome)
      =================================================================== */}
      <aside className="hidden md:flex md:flex-col w-60 bg-white border-r border-[#E5E7EB] shrink-0 justify-between sticky top-0 h-screen">
        <div>
          {/* Handshake Logo Header */}
          <div className="px-5 py-5 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#D3FB52] flex items-center justify-center shadow-xs border border-[#14151C]/10">
              <span className="font-black text-xl tracking-tighter text-[#14151C] leading-none">
                h
              </span>
            </div>
            <div>
              <span className="font-bold text-base tracking-tight text-[#14151C] block leading-tight">
                Handshake
              </span>
              <span className="text-[11px] text-[#525866] font-medium">
                {profile.school}
              </span>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="px-3 mt-1 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    if (!item.active) {
                      showToastMessage(`${item.label} view is outside this single-screen prototype.`, 'info');
                    }
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    item.active
                      ? 'bg-[#14151C] text-white'
                      : 'text-[#525866] hover:bg-[#F7F7F8] hover:text-[#14151C]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${item.active ? 'text-[#D3FB52]' : 'text-[#525866]'}`} />
                    {item.label}
                  </span>
                  {item.badge && (
                    <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded-full bg-[#D3FB52] text-[#14151C]">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Prototype Badge */}
        <div className="p-4 border-t border-[#E5E7EB]">
          <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-[#14151C] text-white text-xs font-medium w-full justify-center shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#D3FB52] shrink-0" />
            <span>Prototype with made-up data</span>
          </div>
        </div>
      </aside>

      {/* ===================================================================
          MAIN WORKSPACE
      =================================================================== */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* TOP SEARCH, FILTERS & PROFILE BAR */}
        <header className="bg-white border-b border-[#E5E7EB] px-4 lg:px-6 py-3 shrink-0 z-20">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Mobile Brand + Search */}
            <div className="flex items-center gap-2.5 flex-1 min-w-[240px] max-w-xl">
              <div className="md:hidden w-8 h-8 rounded-lg bg-[#D3FB52] flex items-center justify-center shrink-0">
                <span className="font-black text-lg text-[#14151C]">h</span>
              </div>
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#525866] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search roles, companies, or skills..."
                  className="w-full pl-10 pr-4 py-2 text-sm bg-[#F7F7F8] border border-[#E5E7EB] rounded-full focus:outline-none focus:bg-white focus:border-[#14151C] transition-colors"
                />
              </div>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setFilterInternship(!filterInternship)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  filterInternship
                    ? 'bg-[#14151C] text-white border-[#14151C]'
                    : 'bg-white text-[#525866] border-[#E5E7EB] hover:border-[#14151C]'
                }`}
              >
                Internship
              </button>
              <button
                type="button"
                onClick={() => setFilterBayAreaOrRemote(!filterBayAreaOrRemote)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  filterBayAreaOrRemote
                    ? 'bg-[#14151C] text-white border-[#14151C]'
                    : 'bg-white text-[#525866] border-[#E5E7EB] hover:border-[#14151C]'
                }`}
              >
                Bay Area / Remote
              </button>

              {/* Prominent New Feature Toggle: Hide Dealbreakers */}
              <button
                type="button"
                onClick={() => setHideDealbreakers(!hideDealbreakers)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  hideDealbreakers
                    ? 'bg-[#D3FB52] text-[#14151C] border-[#14151C] shadow-xs'
                    : 'bg-white text-[#14151C] border-[#14151C]/30 hover:bg-[#D3FB52]/25'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Hide Dealbreakers</span>
                {dealbreakerCount > 0 && (
                  <span
                    className={`ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                      hideDealbreakers ? 'bg-[#14151C] text-[#D3FB52]' : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    {dealbreakerCount}
                  </span>
                )}
              </button>
            </div>

            {/* Interactive Mock Student Profile Selector Pill */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileDrawerOpen(!profileDrawerOpen)}
                className="inline-flex items-center gap-2.5 pl-2 pr-3.5 py-1.5 rounded-full bg-[#F7F7F8] hover:bg-[#EFEFF2] border border-[#E5E7EB] transition-colors text-left"
              >
                <div className="w-7 h-7 rounded-full bg-[#14151C] text-[#D3FB52] flex items-center justify-center text-xs font-bold">
                  MC
                </div>
                <div className="text-xs leading-tight">
                  <span className="font-semibold text-[#14151C] block">
                    {profile.name} · {profile.gradTerm.replace('Spring ', 'Class of ')}
                  </span>
                  <span className="text-[#525866] text-[11px] flex items-center gap-1">
                    {profile.workAuth === 'US Citizen' ? 'US Citizen' : 'F-1 / Sponsorship'} · {profile.calendar.split(' ')[0]}
                  </span>
                </div>
                <span className="ml-1 px-2 py-0.5 rounded-full bg-white border border-[#E5E7EB] text-[11px] font-semibold text-[#14151C] flex items-center gap-1">
                  <SlidersHorizontal className="w-3 h-3" />
                  Customize
                </span>
              </button>

              {/* Profile Customizer Popover */}
              {profileDrawerOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setProfileDrawerOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-[340px] sm:w-[380px] bg-white rounded-2xl shadow-xl border border-[#E5E7EB] p-5 z-40">
                    <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB]">
                      <div>
                        <h3 className="text-sm font-bold text-[#14151C]">
                          Mock Student Profile
                        </h3>
                        <p className="text-xs text-[#525866]">
                          Changes recalculate all job guardrails in real time
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setProfileDrawerOpen(false)}
                        className="p-1.5 rounded-lg text-[#525866] hover:bg-[#F7F7F8]"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-4 space-y-4">
                      {/* Graduation Term */}
                      <div>
                        <label className="text-xs font-semibold text-[#14151C] block mb-1.5">
                          Graduation Term
                        </label>
                        <div className="grid grid-cols-3 gap-1.5">
                          {['Spring 2027', 'Spring 2028', 'Spring 2029'].map((term) => (
                            <button
                              key={term}
                              type="button"
                              onClick={() => setProfile((p) => ({ ...p, gradTerm: term }))}
                              className={`py-1.5 px-2 rounded-lg text-xs font-medium border transition-colors ${
                                profile.gradTerm === term
                                  ? 'bg-[#14151C] text-[#D3FB52] border-[#14151C]'
                                  : 'bg-white text-[#525866] border-[#E5E7EB] hover:border-[#14151C]'
                              }`}
                            >
                              {term}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Work Authorization */}
                      <div>
                        <label className="text-xs font-semibold text-[#14151C] block mb-1.5">
                          Work Authorization
                        </label>
                        <div className="grid grid-cols-2 gap-1.5">
                          {['US Citizen', 'F-1 / Needs Sponsorship'].map((auth) => (
                            <button
                              key={auth}
                              type="button"
                              onClick={() => setProfile((p) => ({ ...p, workAuth: auth }))}
                              className={`py-1.5 px-2.5 rounded-lg text-xs font-medium border transition-colors ${
                                profile.workAuth === auth
                                  ? 'bg-[#14151C] text-[#D3FB52] border-[#14151C]'
                                  : 'bg-white text-[#525866] border-[#E5E7EB] hover:border-[#14151C]'
                              }`}
                            >
                              {auth}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Academic Calendar */}
                      <div>
                        <label className="text-xs font-semibold text-[#14151C] block mb-1.5">
                          Academic Calendar
                        </label>
                        <div className="grid grid-cols-2 gap-1.5">
                          {['Quarter System', 'Semester System'].map((cal) => (
                            <button
                              key={cal}
                              type="button"
                              onClick={() => setProfile((p) => ({ ...p, calendar: cal }))}
                              className={`py-1.5 px-2.5 rounded-lg text-xs font-medium border text-left transition-colors ${
                                profile.calendar === cal
                                  ? 'bg-[#14151C] text-[#D3FB52] border-[#14151C]'
                                  : 'bg-white text-[#525866] border-[#E5E7EB] hover:border-[#14151C]'
                              }`}
                            >
                              <span className="block font-semibold">{cal}</span>
                              <span
                                className={`text-[10px] ${
                                  profile.calendar === cal ? 'text-white/80' : 'text-[#525866]'
                                }`}
                              >
                                {CALENDAR_FINALS_END[cal].detail}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Skills */}
                      <div>
                        <label className="text-xs font-semibold text-[#14151C] block mb-1.5">
                          Skills ({profile.skills.length} selected)
                        </label>
                        <div className="flex flex-wrap gap-1.5">
                          {ALL_SKILLS.map((skill) => {
                            const active = profile.skills.includes(skill);
                            return (
                              <button
                                key={skill}
                                type="button"
                                onClick={() => toggleSkill(skill)}
                                className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${
                                  active
                                    ? 'bg-[#D3FB52] text-[#14151C] border-[#14151C]'
                                    : 'bg-[#F7F7F8] text-[#525866] border-[#E5E7EB] hover:border-[#14151C]'
                                }`}
                              >
                                {active ? '✓ ' : '+ '}
                                {skill}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Interview Preference */}
                      <div>
                        <label className="text-xs font-semibold text-[#14151C] block mb-1.5">
                          Interview Style Preference
                        </label>
                        <div className="grid grid-cols-2 gap-1.5">
                          {['Prefer Practical / Project Deep-Dive', 'Any'].map((pref) => (
                            <button
                              key={pref}
                              type="button"
                              onClick={() => setProfile((p) => ({ ...p, interviewPref: pref }))}
                              className={`py-1.5 px-2.5 rounded-lg text-xs font-medium border transition-colors ${
                                profile.interviewPref === pref
                                  ? 'bg-[#14151C] text-[#D3FB52] border-[#14151C]'
                                  : 'bg-white text-[#525866] border-[#E5E7EB] hover:border-[#14151C]'
                              }`}
                            >
                              {pref}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#E5E7EB] flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setProfile(INITIAL_PROFILE)}
                        className="text-xs font-medium text-[#525866] hover:text-[#14151C]"
                      >
                        Reset to Maya Chen
                      </button>
                      <button
                        type="button"
                        onClick={() => setProfileDrawerOpen(false)}
                        className="px-4 py-1.5 rounded-full bg-[#14151C] text-white text-xs font-semibold hover:bg-black"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* ===================================================================
            TWO-COLUMN SPLIT VIEW (Job List + Job Detail)
        =================================================================== */}
        <main className="flex-1 flex overflow-hidden">
          {/* LEFT COLUMN: JOB LIST (~38% on desktop) */}
          <section
            className={`${
              mobileDetailOpen ? 'hidden lg:flex' : 'flex'
            } flex-col w-full lg:w-[38%] xl:w-[36%] border-r border-[#E5E7EB] bg-[#F7F7F8] overflow-y-auto`}
          >
            <div className="px-4 py-3 flex items-center justify-between border-b border-[#E5E7EB] bg-white/70 sticky top-0 backdrop-blur-xs z-10">
              <span className="text-xs font-semibold text-[#525866]">
                Showing {filteredJobs.length} of {JOBS_DATA.length} Summer 2027 internships
              </span>
              {hideDealbreakers && (
                <span className="text-[11px] font-semibold text-[#14151C] bg-[#D3FB52] px-2 py-0.5 rounded-full">
                  Dealbreakers hidden
                </span>
              )}
            </div>

            <div className="p-3 space-y-2.5">
              {filteredJobs.length === 0 ? (
                <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 text-center">
                  <p className="text-sm font-semibold text-[#14151C]">No roles match your filters</p>
                  <p className="text-xs text-[#525866] mt-1">
                    Try clearing your search or toggling off "Hide Dealbreakers".
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setHideDealbreakers(false);
                    }}
                    className="mt-3 px-4 py-1.5 rounded-full bg-[#14151C] text-white text-xs font-semibold"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                filteredJobs.map((job) => {
                  const isSelected = selectedJob?.id === job.id;
                  const isApplied = appliedJobIds.includes(job.id);
                  const { overallStatus, compactPill } = job.evalResult;

                  const pillStyle =
                    overallStatus === 'fail'
                      ? 'bg-rose-50 text-rose-700 border-rose-200'
                      : overallStatus === 'warn'
                      ? 'bg-amber-50 text-amber-800 border-amber-200'
                      : 'bg-emerald-50 text-emerald-700 border-emerald-200';

                  return (
                    <button
                      key={job.id}
                      type="button"
                      onClick={() => {
                        setSelectedJobId(job.id);
                        setShowFlexibilityNote(false);
                        setMobileDetailOpen(true);
                      }}
                      className={`w-full text-left p-4 rounded-xl border transition-all bg-white ${
                        isSelected
                          ? 'border-[#14151C] ring-1 ring-[#14151C] shadow-xs'
                          : 'border-[#E5E7EB] hover:border-[#14151C]/40'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl ${job.brandBg} ${job.brandText} flex items-center justify-center font-bold text-sm shrink-0`}
                        >
                          {job.monogram}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm font-bold text-[#14151C] leading-snug truncate">
                              {job.title}
                            </h3>
                            {isApplied && (
                              <span className="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#14151C] text-[#D3FB52]">
                                Applied ✓
                              </span>
                            )}
                          </div>
                          <p className="text-xs font-medium text-[#525866] mt-0.5">
                            {job.company}
                          </p>
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mt-2 text-xs text-[#525866]">
                            <span>{job.location}</span>
                            <span>·</span>
                            <span className="font-semibold text-[#14151C]">{job.pay}</span>
                            <span>·</span>
                            <span>{job.posted}</span>
                          </div>

                          {/* Compact Guardrail Status Pill */}
                          <div className="mt-2.5 flex items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${pillStyle}`}
                            >
                              {overallStatus === 'fail' && <XCircle className="w-3 h-3" />}
                              {overallStatus === 'warn' && <AlertTriangle className="w-3 h-3" />}
                              {overallStatus === 'pass' && <CheckCircle2 className="w-3 h-3" />}
                              {compactPill}
                            </span>
                            <span className="text-[11px] text-[#525866] truncate">
                              {job.interviewCategory === 'algo' ? 'Coding Screen' : 'Project Deep-Dive'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </section>

          {/* RIGHT COLUMN: JOB DETAIL PANE (~62% on desktop) */}
          <section
            className={`${
              mobileDetailOpen ? 'flex' : 'hidden lg:flex'
            } flex-col flex-1 bg-white overflow-y-auto`}
          >
            {selectedJob && (
              <div className="max-w-3xl w-full mx-auto px-5 sm:px-8 py-6">
                {/* Mobile Back Button */}
                <button
                  type="button"
                  onClick={() => setMobileDetailOpen(false)}
                  className="lg:hidden inline-flex items-center gap-1.5 text-xs font-semibold text-[#525866] mb-4 hover:text-[#14151C]"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back to jobs
                </button>

                {/* JOB HEADER */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#E5E7EB]">
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`w-12 h-12 rounded-xl ${selectedJob.brandBg} ${selectedJob.brandText} flex items-center justify-center font-bold text-base shrink-0`}
                    >
                      {selectedJob.monogram}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#525866]">
                        {selectedJob.company}
                      </p>
                      <h1 className="text-xl font-bold text-[#14151C] tracking-tight mt-0.5">
                        {selectedJob.title}
                      </h1>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mt-2 text-xs text-[#525866]">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {selectedJob.location} ({selectedJob.locationType})
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#14151C]">
                          <DollarSign className="w-3.5 h-3.5" />
                          {selectedJob.pay}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {selectedJob.deadline}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Save & Apply Actions */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleSave(selectedJob.id)}
                      className={`p-2.5 rounded-full border transition-colors ${
                        savedJobIds.includes(selectedJob.id)
                          ? 'bg-[#14151C] text-[#D3FB52] border-[#14151C]'
                          : 'bg-white text-[#14151C] border-[#E5E7EB] hover:border-[#14151C]'
                      }`}
                      title={savedJobIds.includes(selectedJob.id) ? 'Saved' : 'Save job'}
                    >
                      <Bookmark
                        className="w-4 h-4"
                        fill={savedJobIds.includes(selectedJob.id) ? 'currentColor' : 'none'}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleApplyClick(selectedJob)}
                      disabled={appliedJobIds.includes(selectedJob.id)}
                      className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                        appliedJobIds.includes(selectedJob.id)
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default'
                          : 'bg-[#14151C] text-[#D3FB52] hover:bg-black shadow-xs'
                      }`}
                    >
                      {appliedJobIds.includes(selectedJob.id) ? 'Applied ✓' : 'Apply'}
                    </button>
                  </div>
                </div>

                {/* ===========================================================
                    CORE FEATURE: "BEFORE YOU APPLY" GUARDRAIL CARD
                =========================================================== */}
                <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-[#F7F7F8]/70 overflow-hidden shadow-xs">
                  {/* Subtle Handshake Lime Top Accent Bar */}
                  <div className="h-1.5 w-full bg-[#D3FB52]" />

                  <div className="p-5">
                    {/* Card Header */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E7EB]">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-[#14151C] text-[#D3FB52] flex items-center justify-center">
                          <ShieldCheck className="w-4 h-4" />
                        </div>
                        <div>
                          <h2 className="text-sm font-bold text-[#14151C]">
                            Before You Apply · Eligibility &amp; Hiring Check
                          </h2>
                          <p className="text-[11px] text-[#525866]">
                            Checked against {profile.name}’s profile ({profile.gradTerm} · {profile.calendar})
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Verdict Badge */}
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                            selectedJob.evalResult.overallStatus === 'fail'
                              ? 'bg-rose-50 text-rose-700 border-rose-200'
                              : selectedJob.evalResult.overallStatus === 'warn'
                              ? 'bg-amber-50 text-amber-800 border-amber-200'
                              : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          }`}
                        >
                          {selectedJob.evalResult.overallStatus === 'fail' && (
                            <XCircle className="w-3.5 h-3.5" />
                          )}
                          {selectedJob.evalResult.overallStatus === 'warn' && (
                            <AlertTriangle className="w-3.5 h-3.5" />
                          )}
                          {selectedJob.evalResult.overallStatus === 'pass' && (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          )}
                          {selectedJob.evalResult.verdictLabel}
                        </span>

                        {/* Highlight Clues Toggle */}
                        <button
                          type="button"
                          onClick={handleToggleHighlight}
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
                            highlightClues
                              ? 'bg-[#D3FB52] text-[#14151C] border-[#14151C]'
                              : 'bg-white text-[#14151C] border-[#E5E7EB] hover:border-[#14151C]'
                          }`}
                        >
                          <Highlighter className="w-3.5 h-3.5" />
                          {highlightClues ? 'Clues highlighted' : 'Highlight clues in description'}
                        </button>
                      </div>
                    </div>

                    {/* 4-ITEM DETERMINISTIC CHECKLIST GRID */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                      {selectedJob.evalResult.checks.map((check) => {
                        const isFail = check.status === 'fail';
                        const isWarn = check.status === 'warn';
                        return (
                          <div
                            key={check.id}
                            className={`p-3.5 rounded-xl bg-white border ${
                              isFail
                                ? 'border-rose-200'
                                : isWarn
                                ? 'border-amber-200'
                                : 'border-[#E5E7EB]'
                            }`}
                          >
                            <div className="flex items-start gap-2.5">
                              <div className="mt-0.5 shrink-0">
                                {isFail ? (
                                  <XCircle className="w-4 h-4 text-rose-600" />
                                ) : isWarn ? (
                                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                                ) : (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                                )}
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-xs font-bold text-[#14151C]">
                                    {check.label}
                                  </span>
                                  <span
                                    className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${
                                      isFail
                                        ? 'bg-rose-50 text-rose-700'
                                        : isWarn
                                        ? 'bg-amber-50 text-amber-800'
                                        : 'bg-emerald-50 text-emerald-700'
                                    }`}
                                  >
                                    {isFail ? 'Mismatch' : isWarn ? 'Heads-Up' : 'Pass'}
                                  </span>
                                </div>
                                <p className="text-xs text-[#525866] mt-1 leading-relaxed">
                                  {check.summary}
                                </p>

                                {/* Inline Source Quote Tag */}
                                {check.clue && (
                                  <p className="mt-2 text-[11px] text-[#525866] bg-[#F7F7F8] px-2 py-1 rounded-md border border-[#E5E7EB]/80 italic line-clamp-2">
                                    “{check.clue}”
                                  </p>
                                )}

                                {/* Quarter-System Flexibility Note Preview */}
                                {check.id === 'calendar' && check.hasCalendarConflict && (
                                  <div className="mt-2">
                                    <button
                                      type="button"
                                      onClick={() => setShowFlexibilityNote(!showFlexibilityNote)}
                                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#14151C] underline decoration-[#D3FB52] decoration-2 underline-offset-2 hover:text-black"
                                    >
                                      <MessageSquare className="w-3 h-3" />
                                      {showFlexibilityNote
                                        ? 'Hide start-date flexibility note'
                                        : 'Preview start-date flexibility note'}
                                    </button>

                                    {showFlexibilityNote && (
                                      <div className="mt-2 p-2.5 rounded-lg bg-amber-50/70 border border-amber-200 text-[11px] text-[#14151C]">
                                        <p className="leading-relaxed">{flexibilityMessage}</p>
                                        <button
                                          type="button"
                                          onClick={handleCopyNote}
                                          className="mt-2 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white border border-amber-300 text-[10px] font-semibold hover:bg-amber-50"
                                        >
                                          {copiedNote ? (
                                            <>
                                              <CheckCheck className="w-3 h-3 text-emerald-600" />
                                              Copied note
                                            </>
                                          ) : (
                                            <>
                                              <Copy className="w-3 h-3" />
                                              Copy for recruiter
                                            </>
                                          )}
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* TRANSPARENT HIRING LOOP STRIP */}
                    <div className="mt-4 p-4 rounded-xl bg-white border border-[#E5E7EB]">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-[#14151C]">
                            Transparent Hiring Loop
                          </span>
                          <span className="text-[11px] text-[#525866]">
                            · {selectedJob.estimatedHours}
                          </span>
                        </div>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                            selectedJob.interviewCategory === 'algo'
                              ? 'bg-slate-100 text-slate-700 border-slate-200'
                              : 'bg-[#D3FB52]/40 text-[#14151C] border-[#14151C]/20'
                          }`}
                        >
                          {selectedJob.interviewStyleBadge}
                        </span>
                      </div>

                      {/* Step-by-Step Pipeline Pills */}
                      <div className="flex flex-wrap items-center gap-2">
                        {selectedJob.hiringLoop.map((stage, idx) => (
                          <React.Fragment key={stage.step}>
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#F7F7F8] border border-[#E5E7EB] text-xs">
                              <span className="w-4 h-4 rounded-full bg-[#14151C] text-[#D3FB52] text-[10px] font-bold flex items-center justify-center">
                                {stage.step}
                              </span>
                              <span className="font-semibold text-[#14151C]">{stage.title}</span>
                              <span className="text-[11px] text-[#525866]">({stage.detail})</span>
                            </div>
                            {idx < selectedJob.hiringLoop.length - 1 && (
                              <ChevronRight className="w-3.5 h-3.5 text-[#9CA3AF] hidden sm:block" />
                            )}
                          </React.Fragment>
                        ))}
                      </div>

                      {/* Soft Informational Note if user prefers Project Deep-Dive */}
                      {selectedJob.evalResult.hasInterviewNote && (
                        <div className="mt-3 flex items-start gap-2 px-3 py-2 rounded-lg bg-sky-50 border border-sky-200 text-xs text-sky-900">
                          <Info className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                          <span>
                            <strong>Interview style heads-up:</strong> Your profile prefers practical/project interviews, and this role includes a standardized OA + live algorithms round.
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* ===========================================================
                    FULL JOB DESCRIPTION (With Dynamic Clue Highlighting)
                =========================================================== */}
                <div className="mt-7 space-y-6 text-sm text-[#374151] leading-relaxed pb-10">
                  <div>
                    <h3 className="text-base font-bold text-[#14151C] mb-2">About the Role</h3>
                    <p>
                      <HighlightedText
                        text={selectedJob.description.about}
                        clues={activeClues}
                        active={highlightClues}
                      />
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#14151C] mb-2">What You’ll Build</h3>
                    <ul className="list-disc pl-5 space-y-1.5">
                      {selectedJob.description.build.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#14151C] mb-2">Requirements</h3>
                    <ul className="list-disc pl-5 space-y-1.5">
                      {selectedJob.description.requirements.map((req, i) => (
                        <li key={i}>
                          <HighlightedText
                            text={req}
                            clues={activeClues}
                            active={highlightClues}
                          />
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    ref={finePrintRef}
                    className={`p-4 rounded-xl border transition-colors ${
                      highlightClues
                        ? 'bg-amber-50/40 border-amber-200'
                        : 'bg-[#F7F7F8] border-[#E5E7EB]'
                    }`}
                  >
                    <h3 className="text-sm font-bold text-[#14151C] mb-1.5">
                      Logistics &amp; Fine Print
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#374151]">
                      <HighlightedText
                        text={selectedJob.description.finePrint}
                        clues={activeClues}
                        active={highlightClues}
                      />
                    </p>
                    <p className="text-xs text-[#525866] mt-3 pt-2.5 border-t border-[#E5E7EB]">
                      Recruiting contact: <span className="font-medium text-[#14151C]">{selectedJob.recruiter}</span>
                    </p>
                  </div>
                </div>
              </div>
            )}
          </section>
        </main>
      </div>

      {/* ===================================================================
          SMART APPLY MODAL 1: HARD DEALBREAKER CONFIRMATION
      =================================================================== */}
      {dealbreakerModalJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#E5E7EB]">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#14151C]">
                  Heads up before you submit
                </h3>
                <p className="text-sm text-[#525866] mt-1.5 leading-relaxed">
                  This posting at <strong className="text-[#14151C]">{dealbreakerModalJob.company}</strong> appears to require{' '}
                  <strong className="text-rose-700">
                    {dealbreakerModalJob.evalResult.hardFails[0]?.dealbreakerReason}
                  </strong>
                  . Applying may result in an automatic screen-out.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={confirmDealbreakerApply}
                className="w-full sm:w-auto px-4 py-2 rounded-full text-xs font-semibold border border-[#E5E7EB] text-[#525866] hover:text-[#14151C] hover:border-[#14151C] transition-colors"
              >
                Submit Anyway
              </button>
              <button
                type="button"
                onClick={jumpToEligibleRoles}
                className="w-full sm:w-auto px-5 py-2 rounded-full text-xs font-bold bg-[#14151C] text-[#D3FB52] hover:bg-black transition-colors"
              >
                Jump to Eligible Roles
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================
          SMART APPLY MODAL 2: QUARTER-SYSTEM SOFT WARNING
      =================================================================== */}
      {softApplyModalJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#E5E7EB]">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#14151C]">
                  Quick Apply to {softApplyModalJob.company}
                </h3>
                <p className="text-xs text-[#525866] mt-1 leading-relaxed">
                  You meet all core requirements, with one schedule heads-up: this cohort starts{' '}
                  <strong className="text-[#14151C]">{softApplyModalJob.startDateLabel}</strong> while your{' '}
                  {profile.calendar} finals end {CALENDAR_FINALS_END[profile.calendar].label}.
                </p>
              </div>
            </div>

            <label className="mt-4 flex items-start gap-2.5 p-3 rounded-xl bg-[#F7F7F8] border border-[#E5E7EB] cursor-pointer">
              <input
                type="checkbox"
                checked={includeFinalsNote}
                onChange={(e) => setIncludeFinalsNote(e.target.checked)}
                className="mt-0.5 rounded border-gray-300 text-[#14151C] focus:ring-[#14151C]"
              />
              <span className="text-xs text-[#14151C] leading-snug">
                <strong>Include note about June 10 finals end date</strong> — lets the recruiter know upfront you may need a 1-week start-date shift.
              </span>
            </label>

            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setSoftApplyModalJob(null)}
                className="px-4 py-2 rounded-full text-xs font-semibold text-[#525866] hover:text-[#14151C]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmSoftApply}
                className="px-5 py-2 rounded-full text-xs font-bold bg-[#14151C] text-[#D3FB52] hover:bg-black"
              >
                Confirm &amp; Apply
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================
          TOAST NOTIFICATION
      =================================================================== */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#14151C] text-white text-xs font-semibold shadow-lg border border-white/10">
          <span
            className={`w-2 h-2 rounded-full ${
              toast.tone === 'warn'
                ? 'bg-amber-400'
                : toast.tone === 'info'
                ? 'bg-sky-400'
                : 'bg-[#D3FB52]'
            }`}
          />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
