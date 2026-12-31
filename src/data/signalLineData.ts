export type LineId = "agents" | "voice" | "civic" | "games";

export interface LineMeta {
  id: LineId;
  label: string;
  color: string;
  cssVar: string;
  description: string;
}

export const LINES: Record<LineId, LineMeta> = {
  agents: {
    id: "agents",
    label: "Agents",
    color: "#5E3A87",
    cssVar: "var(--jacaranda)",
    description: "Autonomous and multi-agent workflows with verification gates",
  },
  voice: {
    id: "voice",
    label: "Voice & Language",
    color: "#0E6668",
    cssVar: "var(--line)",
    description: "Multilingual speech, transcription, and noisy-channel recovery",
  },
  civic: {
    id: "civic",
    label: "Civic",
    color: "#1F6B43",
    cssVar: "var(--clear)",
    description: "Public-interest, healthcare, accessibility, and community systems",
  },
  games: {
    id: "games",
    label: "Games",
    color: "#855400",
    cssVar: "var(--brass)",
    description: "Interactive simulations, browser games, and playful interfaces",
  },
};

export interface StationStop {
  stop: number;
  id: string;
  sign: string;
  holds: string;
  isFlagship?: boolean;
}

export const STATIONS: StationStop[] = [
  { stop: 0, id: "signal", sign: "Signal", holds: "Opening" },
  { stop: 1, id: "origin", sign: "Origin", holds: "About and education" },
  { stop: 2, id: "service-record", sign: "Service Record", holds: "Experience and leadership" },
  { stop: 3, id: "interchange", sign: "Interchange", holds: "Six flagship projects", isFlagship: true },
  { stop: 4, id: "all-stations", sign: "All Stations", holds: "Every other project" },
  { stop: 5, id: "the-lines", sign: "The Lines", holds: "Skills" },
  { stop: 6, id: "departures", sign: "Departures", holds: "Hackathons and results" },
  { stop: 7, id: "waiting-hall", sign: "Waiting Hall", holds: "Events organised" },
  { stop: 8, id: "ticket-rail", sign: "Ticket Rail", holds: "Certifications and courses" },
  { stop: 9, id: "ticket-counter", sign: "Ticket Counter", holds: "Contact" },
];

export const PROFILE = {
  name: "Mohammed Ayaan Adil Ahmed",
  headline: "Mohammed Ayaan Adil Ahmed",
  subheadline: "I build AI agents and backends that check their work before they act.",
  rule: "Noise becomes signal. Signal gets checked. Then it moves.",
  aboutNotice:
    "I'm a third-year CSE student at Alliance University. I build AI agents and cloud apps in Python and TypeScript. I started with small browser games, and now I build things like a dispatcher for community fridges and a decoder for noisy train announcements.",
  photo: "/images/profile.jpeg",
  photoAlt: "Portrait of Mohammed Ayaan Adil Ahmed",
  location: "Bengaluru, India",
  email: "m.ayaan.a.ahmed@gmail.com",
  availability: "Open to internships and freelance work.",
  socials: [
    { label: "GitHub", href: "https://github.com/git791", handle: "@git791" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mohammed-ayaan-adil-ahmed/", handle: "in/mohammed-ayaan-adil-ahmed" },
    { label: "X", href: "https://x.com/AdDeLoOp", handle: "@AdDeLoOp" },
    { label: "Devpost", href: "https://devpost.com/AdDeLoOp", handle: "AdDeLoOp" },
    { label: "LeetCode", href: "https://leetcode.com/u/AdDeLoOp/", handle: "u/AdDeLoOp" },
  ],
};

export interface EducationStop {
  degree: string;
  institution: string;
  period: string;
  detail: string;
}

export const EDUCATION: EducationStop[] = [
  {
    degree: "B.Tech CSE",
    institution: "Alliance University",
    period: "2024 to 2028",
    detail: "Third-year Computer Science and Engineering student in Bengaluru.",
  },
  {
    degree: "Pre-University Science",
    institution: "Presidency PU College",
    period: "2022 to 2024",
    detail: "Physics, Chemistry, Mathematics, and Computer Science.",
  },
  {
    degree: "Pearson Edexcel IGCSE",
    institution: "Iqra International School",
    period: "2016 to 2022",
    detail: "International General Certificate of Secondary Education.",
  },
];

export interface ServiceRole {
  id: string;
  role: string;
  where: string;
  when: string;
  current: boolean;
  summary: string;
  highlights: string[];
}

export const SERVICE_RECORD: ServiceRole[] = [
  {
    id: "stardy",
    role: "Senior Backend Developer (remote, part-time)",
    where: "STARDY AI",
    when: "Feb 2026 to now",
    current: true,
    summary: "Building backend services and AI agent pipelines remotely while completing undergraduate studies.",
    highlights: ["Backend APIs and agent orchestration", "Production data pipelines and reliability checks"],
  },
  {
    id: "hack-club",
    role: "President",
    where: "Hack Club, Alliance University",
    when: "Mar 2026 to now",
    current: true,
    summary: "Leading the university's Hack Club, fostering a hands-on developer culture and running build sessions.",
    highlights: ["Organised Overnight Build Hackathon and Shipaton Demo Day", "Mentoring student engineering teams across sprints"],
  },
  {
    id: "aws-sbg",
    role: "Student Builder Group Leader",
    where: "AWS",
    when: "Feb 2026 to now",
    current: true,
    summary: "Connecting Alliance University students with AWS cloud learning tracks and hands-on infrastructure workshops.",
    highlights: ["Cloud upskilling sessions and architecture walkthroughs", "Peer mentorship on serverless and Bedrock"],
  },
  {
    id: "ieee",
    role: "Vice Chair",
    where: "IEEE Student Branch",
    when: "Oct 2026 to now",
    current: true,
    summary: "Serving as Vice Chair at Alliance University, supporting technical symposiums and engineering programs.",
    highlights: ["Student engineering development programs", "Cross-chapter technical events"],
  },
  {
    id: "hackerrank",
    role: "Campus Crew (earlier Campus Ambassador)",
    where: "HackerRank",
    when: "Feb 2026 to now",
    current: true,
    summary: "Driving competitive programming contests, workshops, and student developer community growth on campus.",
    highlights: ["Promoted coding challenges including Orchestrate", "Transitioned from Campus Ambassador to Campus Crew"],
  },
  {
    id: "iic",
    role: "IIC Student Coordinator and Innovation Ambassador",
    where: "Alliance University IIC",
    when: "Aug 2025 to now",
    current: true,
    summary: "Coordinating innovation and entrepreneurship activities under the Institution's Innovation Council.",
    highlights: ["Student prototype reviews and demo days", "Connecting builders with faculty mentors"],
  },
  {
    id: "techfest",
    role: "College Ambassador",
    where: "Techfest, IIT Bombay",
    when: "2026 to 2027",
    current: true,
    summary: "Representing Techfest IIT Bombay on campus and coordinating student participation in competitions.",
    highlights: ["Campus outreach for technical competitions", "Student team coordination"],
  },
  {
    id: "sig-genai",
    role: "Industry and Outreach Co-Lead",
    where: "SIG for Future Tech and GenAI",
    when: "Feb 2026 to now",
    current: true,
    summary: "Co-leading industry outreach and community events for the Student Interest Group in Future Tech and GenAI.",
    highlights: ["Speaker outreach and technical sessions", "Applied GenAI workshops"],
  },
  {
    id: "coe-nbs",
    role: "Intern",
    where: "Centre of Excellence for Nature-Based Solutions",
    when: "Aug 2025 to Feb 2026",
    current: false,
    summary: "Worked on applied software and environmental data projects at the university Centre of Excellence.",
    highlights: ["Applied data workflows for sustainability initiatives", "Completed 6-month term"],
  },
  {
    id: "1m1b",
    role: "Student Intern (remote)",
    where: "1M1B",
    when: "Dec 2025 to Jan 2026",
    current: false,
    summary: "Completed a focused winter remote internship building youth-led technology solutions.",
    highlights: ["Project delivery within a 2-month sprint", "Remote collaboration"],
  },
];

export type SimulationKey =
  | "neighbournode"
  | "access-agent"
  | "kaankhol"
  | "ordivanta"
  | "talentdna"
  | "vaneloop";

export interface FlagshipProject {
  id: SimulationKey;
  stationCode: string;
  title: string;
  team: string;
  oneLine: string;
  proof: string;
  lines: LineId[];
  tech: string[];
  liveUrl?: string;
  codeUrl: string;
  caseStudy: {
    problem: string;
    howItWorks: string;
    whatIDid: string;
    proof: string;
    whatIdFixNext: string;
  };
  simulationLabel: string;
}

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: "neighbournode",
    stationCode: "IC-01",
    title: "NeighbourNode",
    team: "team of 3",
    oneLine: "Keeps community fridges stocked",
    proof: "3 agents; food safety checked by fixed code",
    lines: ["agents", "civic"],
    tech: ["Strands Agents", "Bedrock", "Lambda", "DynamoDB"],
    liveUrl: "https://neighbour-node-black.vercel.app/",
    codeUrl: "https://github.com/git791/NeighbourNode",
    caseStudy: {
      problem:
        "Community fridges depend on ad-hoc donations. Perishable or unsafe items spoil quickly, and surplus food at nearby cafes rarely reaches the fridge that needs it.",
      howItWorks:
        "Three specialised agents handle intake, fridge inventory matching, and volunteer dispatch. Before any item is accepted, deterministic rule-based code checks food-safety constraints (such as raw meat, unsealed dairy, or expired goods) so the LLM cannot override safety.",
      whatIDid:
        "Designed the multi-agent workflow with Strands Agents on Amazon Bedrock, built the AWS Lambda and DynamoDB state layer, and wrote the deterministic food-safety gate.",
      proof: "Three coordinated agents live in production with fixed-code safety validation before dispatch.",
      whatIdFixNext:
        "Add photo-based freshness estimation at drop-off and SMS fallback for volunteers without data connectivity.",
    },
    simulationLabel: "A small simulation of the deterministic food-safety gate",
  },
  {
    id: "access-agent",
    stationCode: "IC-02",
    title: "Access Agent",
    team: "team of 2",
    oneLine: "Fixes accessibility issues and proves the fix",
    proof: "Opens a pull request only if checks pass",
    lines: ["agents", "civic"],
    tech: ["TypeScript", "Playwright", "Inngest", "Supabase"],
    liveUrl: "https://access-agent-sable.vercel.app/",
    codeUrl: "https://github.com/git791/Access-Agent",
    caseStudy: {
      problem:
        "Automated accessibility scanners list dozens of WCAG violations, but developers still have to locate the source component, write the fix, and verify nothing broke.",
      howItWorks:
        "The agent crawls the target URL with Playwright and axe-core, synthesises a source-level patch in an isolated sandbox, and re-runs the browser audit on the patched render. Only if the violation count drops and checks pass does it open a GitHub pull request.",
      whatIDid:
        "Built the closed-loop verification pipeline using TypeScript, Playwright, Inngest background orchestration, and Supabase state tracking.",
      proof: "Pull requests are gated strictly on passing post-patch Playwright + axe-core verification.",
      whatIdFixNext:
        "Support keyboard-trap detection across multi-step modals and preserve component library abstractions better.",
    },
    simulationLabel: "A small simulation of the before/after verification gate",
  },
  {
    id: "kaankhol",
    stationCode: "IC-03",
    title: "KaanKhol",
    team: "team of 2",
    oneLine: "Recovers facts from noisy train announcements",
    proof: "Up to +26.6% fact recovery in a simulated 0 dB noise test",
    lines: ["voice", "civic"],
    tech: ["Cloudflare Workers", "React", "Gnani"],
    liveUrl: "https://kaankhol.pages.dev/",
    codeUrl: "https://github.com/git791/KaanKhol",
    caseStudy: {
      problem:
        "Indian railway platform announcements repeat in three languages over heavy crowd and horn noise. Missing one digit in a train number or platform means missing the train.",
      howItWorks:
        "KaanKhol decodes the English, Hindi, and Kannada passes via Gnani speech recognition, extracts structured entities (train number, platform, status), and cross-votes across the three language readings against timetable ground truth.",
      whatIDid:
        "Built the Cloudflare Workers edge pipeline, the cross-language voting logic, and the React timetable verification interface.",
      proof: "Achieved up to +26.6% fact recovery in a simulated 0 dB signal-to-noise test compared to single-pass transcription.",
      whatIdFixNext:
        "Add live microphone streaming with WebRTC VAD so commuters can record directly on noisy platforms offline-first.",
    },
    simulationLabel: "A small simulation of three-language noisy announcement voting",
  },
  {
    id: "ordivanta",
    stationCode: "IC-04",
    title: "Ordivanta",
    team: "team of 4",
    oneLine: "Builds factory shift rosters and repairs them",
    proof: "63 backend tests",
    lines: ["agents", "civic"],
    tech: ["FastAPI", "PuLP/HiGHS", "Next.js"],
    liveUrl: "https://ordivanta.vercel.app/",
    codeUrl: "https://github.com/git791/Ordivanta",
    caseStudy: {
      problem:
        "When a factory worker calls in sick before a shift, supervisors scramble to reassign certified operators without breaking rest-hour rules or overloading lines.",
      howItWorks:
        "Ordivanta formulates shift scheduling as a mixed-integer linear program using PuLP and the HiGHS solver. When an absence occurs, it repairs only the affected slots while preserving existing assignments where possible.",
      whatIDid:
        "Engineered the FastAPI optimisation backend, constraint modelling in PuLP/HiGHS, and the 63-test backend verification suite.",
      proof: "63 automated backend tests covering hard rest constraints, skill certifications, and minimal-disruption repair.",
      whatIdFixNext:
        "Add shift-swap preference weighting so workers can trade shifts with zero supervisor intervention.",
    },
    simulationLabel: "A small simulation of minimal-disruption roster repair",
  },
  {
    id: "talentdna",
    stationCode: "IC-05",
    title: "TalentDNA",
    team: "team of 2",
    oneLine: "Ranks candidates and explains why",
    proof: "100,000+ candidate pool, 5 scoring axes",
    lines: ["agents"],
    tech: ["FastAPI", "LangGraph", "FAISS", "Gemini"],
    codeUrl: "https://github.com/git791/TalentDNA",
    caseStudy: {
      problem:
        "Keyword-only resume filters miss qualified engineers, while opaque AI rankers give recruiters a single number with no auditable reason.",
      howItWorks:
        "FAISS retrieves semantically relevant profiles from a 100,000+ candidate index, and a LangGraph pipeline with Gemini scores each finalist across five explicit axes—returning evidence-backed reasons for every score.",
      whatIDid:
        "Built the FastAPI + FAISS retrieval layer and the LangGraph multi-axis evaluation graph.",
      proof: "Evaluates across a 100,000+ candidate pool with structured, inspectable 5-axis rationales.",
      whatIdFixNext:
        "Add blind-review mode that strips names and institutions before the scoring stage.",
    },
    simulationLabel: "A small simulation of 5-axis candidate scoring",
  },
  {
    id: "vaneloop",
    stationCode: "IC-06",
    title: "VaneLoop",
    team: "solo",
    oneLine: "Estimates remaining engine life",
    proof: "Simulated NASA C-MAPSS data, with uncertainty range",
    lines: ["agents"],
    tech: ["Next.js", "FastAPI", "Cassandra", "Redis"],
    liveUrl: "https://vane-loop.vercel.app",
    codeUrl: "https://github.com/git791/VaneLoop",
    caseStudy: {
      problem:
        "Point-estimate maintenance alerts tell engineers an engine has '42 cycles left' without showing how confident the model is, risking either premature grounding or late maintenance.",
      howItWorks:
        "VaneLoop streams simulated NASA C-MAPSS turbofan sensor telemetry through a FastAPI SSE backend, stores fleet time-series in Apache Cassandra and Redis, and outputs quantile predictions with an explicit uncertainty band.",
      whatIDid:
        "Built the full stack: FastAPI streaming pipeline, Cassandra/Redis storage, quantile RUL estimation, and Next.js fleet dashboard.",
      proof: "Verified on simulated NASA C-MAPSS turbofan degradation trajectories with calibrated uncertainty bounds.",
      whatIdFixNext:
        "Add anomaly-triggered sensor feature attribution so technicians see which subsystem drives the drop.",
    },
    simulationLabel: "A small simulation of RUL cycle scrubbing with uncertainty bounds",
  },
];

export interface ArchiveProject {
  name: string;
  year: string;
  line: LineId | "other";
  categoryLabel: string;
  tech: string[];
  codeUrl?: string;
  liveUrl?: string;
}

export const ALL_STATIONS_PROJECTS: ArchiveProject[] = [
  // Agents
  { name: "Calm Aid", year: "2026", line: "agents", categoryLabel: "Agents", tech: ["Gemini", "FastAPI", "Cloud Run", "SSE"], codeUrl: "https://github.com/git791/Calm-Aid" },
  { name: "GreenEvent AI", year: "2025", line: "agents", categoryLabel: "Agents", tech: ["Python", "Google ADK", "Gemini"], codeUrl: "https://github.com/git791/GreenAI-Agent" },
  { name: "Meridian", year: "2026", line: "agents", categoryLabel: "Agents", tech: ["Python", "Multi-Agent"], codeUrl: "https://github.com/git791/Meridian" },
  { name: "Zero.co", year: "2026", line: "agents", categoryLabel: "Agents", tech: ["AI Agents", "TypeScript"] },
  { name: "Kaiso OS", year: "2026", line: "agents", categoryLabel: "Agents", tech: ["Agentic OS", "Python"] },
  { name: "90-Day-Oracle", year: "2026", line: "agents", categoryLabel: "Agents", tech: ["Planning Agent", "Python"] },
  { name: "Message Notification Router", year: "2026", line: "agents", categoryLabel: "Agents", tech: ["Routing", "LLM"] },
  { name: "Steward", year: "2026", line: "agents", categoryLabel: "Agents", tech: ["Python", "Agents"], codeUrl: "https://github.com/git791/Steward", liveUrl: "https://steward-sq1v.onrender.com" },
  { name: "BizBoost AI", year: "2026", line: "agents", categoryLabel: "Agents", tech: ["Bedrock", "Lambda", "DynamoDB", "Next.js"], codeUrl: "https://github.com/git791/BizBoost-AI" },

  // Voice and Language
  { name: "PhantomAunt", year: "2026", line: "voice", categoryLabel: "Voice & Language", tech: ["Voice AI", "Multilingual"] },
  { name: "Puente", year: "2026", line: "voice", categoryLabel: "Voice & Language", tech: ["Translation", "Web"], codeUrl: "https://github.com/git791/Puente" },
  { name: "RelayPatch", year: "2026", line: "voice", categoryLabel: "Voice & Language", tech: ["Voice", "Edge"], codeUrl: "https://github.com/git791/RelayPatch" },
  { name: "Brain Dump", year: "2026", line: "voice", categoryLabel: "Voice & Language", tech: ["Python", "Streamlit", "Gemini API"], codeUrl: "https://github.com/git791/Brain-Dump" },

  // Civic
  { name: "JanSetu", year: "2026", line: "civic", categoryLabel: "Civic", tech: ["Vertex AI", "FastAPI", "React"], codeUrl: "https://github.com/git791/JanSetu" },
  { name: "TerraPulse", year: "2026", line: "civic", categoryLabel: "Civic", tech: ["Geospatial", "AI"], codeUrl: "https://github.com/git791/TerraPulse" },
  { name: "NetraMitra", year: "2026", line: "civic", categoryLabel: "Civic", tech: ["MATLAB", "Gemini API", "FastAPI", "Next.js"], codeUrl: "https://github.com/git791/RetinaSathi" },
  { name: "PRAHARI", year: "2026", line: "civic", categoryLabel: "Civic", tech: ["Civic Tech", "AI"] },
  { name: "The Ombuds Network", year: "2026", line: "civic", categoryLabel: "Civic", tech: ["Civic", "Backend"], codeUrl: "https://github.com/git791/The-Ombuds-Network" },
  { name: "Disease Outbreak Dashboard", year: "2025", line: "civic", categoryLabel: "Civic", tech: ["Python", "Analytics"], codeUrl: "https://github.com/git791/Health-Tracker-Dashboard" },
  { name: "ChainGuard AI", year: "2026", line: "civic", categoryLabel: "Civic", tech: ["Vertex AI", "Firestore", "Maps API"], codeUrl: "https://github.com/git791/Chain-Guard-AI" },
  { name: "Dropout Prediction", year: "2025", line: "civic", categoryLabel: "Civic", tech: ["Python", "ML"], codeUrl: "https://github.com/git791/AI-based-drop-out-prediction-and-counselling-system" },

  // Games and play
  { name: "Tellus Ignota", year: "2026", line: "games", categoryLabel: "Games", tech: ["Game", "Web"], codeUrl: "https://github.com/git791/Tellus-Ignota" },
  { name: "StochastiX", year: "2026", line: "games", categoryLabel: "Games", tech: ["Simulation", "Probability"], codeUrl: "https://github.com/git791/StochastiX" },
  { name: "Footy Mind", year: "2026", line: "games", categoryLabel: "Games", tech: ["Sports", "AI"], codeUrl: "https://github.com/git791/Footy-Mind" },
  { name: "TrackSentinel AI", year: "2026", line: "games", categoryLabel: "Games", tech: ["Telemetry", "AI"], codeUrl: "https://github.com/git791/Track-Sentinel" },
  { name: "Couch Rivals", year: "2026", line: "games", categoryLabel: "Games", tech: ["Multiplayer", "Web"], codeUrl: "https://github.com/git791/Couch-Rivals" },
  { name: "Pulse", year: "2026", line: "games", categoryLabel: "Games", tech: ["Interactive", "Digital Twin"], codeUrl: "https://github.com/git791/Pulse" },
  { name: "Neon Snake and Beats", year: "2025", line: "games", categoryLabel: "Games", tech: ["JavaScript", "Canvas", "Audio"], codeUrl: "https://github.com/git791/Neon-Snake-and-Beats" },
  { name: "T-Rex Runner", year: "2024", line: "games", categoryLabel: "Games", tech: ["JavaScript", "HTML5"], codeUrl: "https://github.com/git791/trex_runner_actual", liveUrl: "https://git791.github.io/trex_runner_actual/" },
  { name: "Plinko", year: "2024", line: "games", categoryLabel: "Games", tech: ["JavaScript", "Physics"], codeUrl: "https://github.com/git791/plinko_1234567", liveUrl: "https://git791.github.io/plinko_1234567/" },
  { name: "Gamified Chemistry Lab", year: "2025", line: "games", categoryLabel: "Games", tech: ["Interactive", "Education"] },

  // Others
  { name: "P2P AutoPay", year: "2026", line: "other", categoryLabel: "Others", tech: ["Payments", "Backend"], codeUrl: "https://github.com/git791/AutoPay" },
  { name: "ChronosDAG", year: "2026", line: "other", categoryLabel: "Others", tech: ["DAG Engine", "Scheduling"], codeUrl: "https://github.com/git791/ChronosDAG" },
  { name: "Aegis Vault", year: "2026", line: "other", categoryLabel: "Others", tech: ["Security", "Storage"], codeUrl: "https://github.com/git791/Aegis-Vault" },
  { name: "OnGod", year: "2026", line: "other", categoryLabel: "Others", tech: ["Web", "Next.js"], codeUrl: "https://github.com/git791/OnGod", liveUrl: "https://on-god-eta.vercel.app" },
  { name: "PromptFlow AI", year: "2026", line: "other", categoryLabel: "Others", tech: ["Operations", "AI"], codeUrl: "https://github.com/git791/PromptFlowAI" },
  { name: "Churn Dashboard", year: "2025", line: "other", categoryLabel: "Others", tech: ["Python", "BI", "ML"], codeUrl: "https://github.com/git791/Business-Intelligence-Dashboard" },
  { name: "EvolJewels Kiosk", year: "2025", line: "other", categoryLabel: "Others", tech: ["JavaScript", "Kiosk UI"], codeUrl: "https://github.com/git791/EvoJewels-Kiosk" },
  { name: "Ω-Mind", year: "2025", line: "other", categoryLabel: "Others", tech: ["AI", "Python"], codeUrl: "https://github.com/git791/--Mind" },
  { name: "FridgeFix", year: "2026", line: "other", categoryLabel: "Others", tech: ["Node.js", "AI"] },
  { name: "NutriVision", year: "2025", line: "other", categoryLabel: "Others", tech: ["Vision", "Health"] },
  { name: "Legacy Ledger Automation", year: "2025", line: "other", categoryLabel: "Others", tech: ["Node.js", "Data Migration"] },
  { name: "Skill Verification on Cardano", year: "2025", line: "other", categoryLabel: "Others", tech: ["Cardano", "DID", "React"] },
  { name: "AI Career Guidance Assistant", year: "2025", line: "other", categoryLabel: "Others", tech: ["Python", "LLM"] },
];

export interface SkillNode {
  name: string;
  line: LineId;
  stations: string[]; // station ids (e.g. "interchange", "service-record", "all-stations")
  usedIn: string[]; // flagship or project names
}

export interface SkillLineGroup {
  id: string;
  label: string;
  line: LineId;
  skills: SkillNode[];
}

export const SKILL_GROUPS: SkillLineGroup[] = [
  {
    id: "languages",
    label: "Languages",
    line: "voice",
    skills: [
      { name: "Python", line: "agents", stations: ["origin", "service-record", "interchange", "all-stations"], usedIn: ["Ordivanta", "TalentDNA", "VaneLoop"] },
      { name: "TypeScript", line: "civic", stations: ["origin", "service-record", "interchange", "all-stations"], usedIn: ["Access Agent", "KaanKhol", "VaneLoop"] },
      { name: "JavaScript", line: "games", stations: ["all-stations", "ticket-rail"], usedIn: ["T-Rex Runner", "Plinko", "Neon Snake"] },
      { name: "Java", line: "other" as LineId, stations: ["ticket-rail"], usedIn: ["Oracle Java Foundations"] },
      { name: "C", line: "games", stations: ["origin"], usedIn: ["Systems & coursework"] },
      { name: "C++", line: "games", stations: ["origin", "ticket-rail"], usedIn: ["DSA & competitive coding"] },
      { name: "SQL", line: "civic", stations: ["interchange", "all-stations"], usedIn: ["KaanKhol", "Access Agent"] },
    ],
  },
  {
    id: "ai-agents",
    label: "AI and agents",
    line: "agents",
    skills: [
      { name: "multi-agent systems", line: "agents", stations: ["interchange", "all-stations", "departures"], usedIn: ["NeighbourNode", "GreenEvent AI", "Meridian"] },
      { name: "Google ADK", line: "agents", stations: ["all-stations", "departures"], usedIn: ["GreenEvent AI"] },
      { name: "Gemini", line: "agents", stations: ["interchange", "all-stations"], usedIn: ["TalentDNA", "Calm Aid", "NetraMitra"] },
      { name: "Amazon Bedrock", line: "agents", stations: ["interchange", "all-stations", "service-record"], usedIn: ["NeighbourNode", "BizBoost AI"] },
      { name: "Strands Agents", line: "agents", stations: ["interchange"], usedIn: ["NeighbourNode"] },
      { name: "LangGraph", line: "agents", stations: ["interchange"], usedIn: ["TalentDNA"] },
      { name: "RAG", line: "voice", stations: ["interchange", "all-stations"], usedIn: ["TalentDNA", "Brain Dump"] },
      { name: "FAISS", line: "agents", stations: ["interchange"], usedIn: ["TalentDNA"] },
    ],
  },
  {
    id: "web-backend",
    label: "Web and backend",
    line: "civic",
    skills: [
      { name: "FastAPI", line: "agents", stations: ["interchange", "all-stations", "service-record"], usedIn: ["Ordivanta", "TalentDNA", "VaneLoop"] },
      { name: "Node.js", line: "civic", stations: ["service-record", "all-stations"], usedIn: ["FridgeFix", "Legacy Ledger"] },
      { name: "Hono", line: "voice", stations: ["interchange"], usedIn: ["KaanKhol"] },
      { name: "React", line: "voice", stations: ["interchange", "all-stations"], usedIn: ["KaanKhol", "JanSetu"] },
      { name: "Next.js", line: "civic", stations: ["interchange", "all-stations"], usedIn: ["Ordivanta", "VaneLoop", "Access Agent"] },
      { name: "Tailwind CSS", line: "games", stations: ["interchange", "all-stations"], usedIn: ["VaneLoop", "Ordivanta"] },
      { name: "REST", line: "civic", stations: ["service-record", "interchange"], usedIn: ["STARDY AI", "Ordivanta"] },
      { name: "WebSockets", line: "voice", stations: ["interchange", "all-stations"], usedIn: ["VaneLoop", "Calm Aid"] },
    ],
  },
  {
    id: "cloud-data",
    label: "Cloud and data",
    line: "civic",
    skills: [
      { name: "AWS", line: "agents", stations: ["service-record", "interchange", "all-stations"], usedIn: ["NeighbourNode", "BizBoost AI", "AWS SBG"] },
      { name: "Google Cloud", line: "civic", stations: ["all-stations", "departures"], usedIn: ["Calm Aid", "ChainGuard AI"] },
      { name: "Cloudflare Workers", line: "voice", stations: ["interchange"], usedIn: ["KaanKhol"] },
      { name: "Vercel", line: "civic", stations: ["interchange"], usedIn: ["NeighbourNode", "Access Agent", "Ordivanta", "VaneLoop"] },
      { name: "PostgreSQL", line: "civic", stations: ["interchange", "service-record"], usedIn: ["Access Agent", "Ordivanta"] },
      { name: "DynamoDB", line: "agents", stations: ["interchange", "all-stations"], usedIn: ["NeighbourNode", "BizBoost AI"] },
      { name: "Redis", line: "agents", stations: ["interchange"], usedIn: ["VaneLoop"] },
      { name: "Cassandra", line: "agents", stations: ["interchange"], usedIn: ["VaneLoop"] },
    ],
  },
  {
    id: "people",
    label: "People",
    line: "games",
    skills: [
      { name: "event hosting", line: "games", stations: ["waiting-hall", "service-record"], usedIn: ["MLH Hack Days", "Shipaton Demo Day"] },
      { name: "public speaking", line: "voice", stations: ["waiting-hall", "service-record"], usedIn: ["AWS SBG", "Flutter + AI workshop"] },
      { name: "mentoring", line: "civic", stations: ["service-record", "waiting-hall"], usedIn: ["Hack Club", "Overnight Build"] },
      { name: "team leadership", line: "agents", stations: ["service-record", "departures"], usedIn: ["Hack Club", "IEEE Student Branch"] },
    ],
  },
];

export interface DepartureRow {
  date: string;
  event: string;
  project: string;
  result: string;
  pinned?: boolean;
  tone: "clear" | "brass" | "line";
}

export const HACKATHONS_HEADER = "35+ hackathons";

export const DEPARTURES: DepartureRow[] = [
  { date: "2026", event: "DevCampus 2026", project: "Flagship sprint build", result: "2nd", pinned: true, tone: "clear" },
  { date: "2026", event: "Battle of Bytes 2026", project: "Systems & problem solving", result: "3rd", pinned: true, tone: "clear" },
  { date: "2026", event: "AI for Bharat", project: "Civic AI build", result: "Top 100", pinned: true, tone: "brass" },
  { date: "2026", event: "Moonshot by AETHRA", project: "Solo build", result: "Top 100 of 600+ solo", pinned: true, tone: "brass" },
  { date: "Nov 2025", event: "Cardano Hackathon Asia", project: "Skill Verification on Cardano", result: "Top 112 shortlist", pinned: true, tone: "line" },
  { date: "2026", event: "Adobe University Hackathon", project: "Product & engineering round", result: "Round 2", pinned: true, tone: "line" },
  { date: "Jan 2026", event: "DreamFlow Buildathon", project: "FridgeFix", result: "Shipped", tone: "line" },
  { date: "Dec 2025", event: "5-Day Gen AI Intensive", project: "GreenEvent AI", result: "Capstone", tone: "line" },
  { date: "Oct 2025", event: "FuelEd Hackathon", project: "EvolJewels Kiosk", result: "Semi-Finalist", tone: "brass" },
  { date: "Sep 2025", event: "Smart India Hackathon", project: "Dropout Prediction", result: "Participant", tone: "line" },
];

export interface EventPoster {
  id: string;
  title: string;
  role: string;
  scale: string;
  date: string;
  platform: string;
}

export const WAITING_HALL_EVENTS: EventPoster[] = [
  {
    id: "mlh-hack-days",
    title: "MLH Hack Days",
    role: "Co-hosted",
    scale: "250+ students",
    date: "3 Sep 2026",
    platform: "Platform 01",
  },
  {
    id: "shipaton",
    title: "Shipaton Demo Day",
    role: "Hosted",
    scale: "11 teams presented",
    date: "30 Sep 2026",
    platform: "Platform 02",
  },
  {
    id: "alliance-one",
    title: "Alliance One, Hack Club & OpenAI Student Collective segment",
    role: "Organised",
    scale: "University showcase",
    date: "29 Oct 2026",
    platform: "Platform 03",
  },
  {
    id: "flutter-ai",
    title: "Flutter + AI workshop",
    role: "Organised",
    scale: "Students built working APKs",
    date: "Dec 2026",
    platform: "Platform 04",
  },
  {
    id: "overnight-build",
    title: "Overnight Build Hackathon",
    role: "Hosted",
    scale: "7 PM to 5 AM",
    date: "9 Dec 2026",
    platform: "Platform 05",
  },
];

export interface CertTicket {
  id: string;
  serial: string;
  title: string;
  issuer: string;
  date: string;
  badgeNote?: string;
  verifyUrl?: string;
}

export const MAIN_CERTIFICATIONS: CertTicket[] = [
  {
    id: "copado-data-360",
    serial: "TKT-01",
    title: "Copado Certified Data 360",
    issuer: "Copado",
    date: "Dec 2026",
  },
  {
    id: "copado-agentia",
    serial: "TKT-02",
    title: "Copado Certified Agentia Advanced",
    issuer: "Copado",
    date: "Dec 2026",
  },
  {
    id: "copado-ai",
    serial: "TKT-03",
    title: "Copado AI Certified Professional",
    issuer: "Copado",
    date: "Jul 2026",
    verifyUrl: "https://lnkd.in/gXu3XGfP",
  },
  {
    id: "oracle-java",
    serial: "TKT-04",
    title: "Oracle Certified Foundations Associate, Java",
    issuer: "Oracle",
    date: "Jul 2026",
    verifyUrl: "https://lnkd.in/gVy8r4dd",
  },
  {
    id: "oci-ai",
    serial: "TKT-05",
    title: "OCI 2025 AI Foundations Associate",
    issuer: "Oracle",
    date: "Oct 2025",
  },
  {
    id: "nptel-dm",
    serial: "TKT-06",
    title: "NPTEL Discrete Mathematics",
    issuer: "IIT Madras",
    date: "Nov 2026",
    badgeNote: "100%, top 1%, Elite + Gold",
  },
  {
    id: "nptel-dsa",
    serial: "TKT-07",
    title: "NPTEL Data Structures and Algorithms Design",
    issuer: "IIT Kanpur",
    date: "Nov 2025",
    badgeNote: "61%, Elite",
  },
];

export interface CourseItem {
  title: string;
  issuer: string;
  date: string;
  kind: "Course" | "Challenge";
}

export const ALL_COURSES: CourseItem[] = [
  { title: "AWS AI Practitioner Challenge", issuer: "Udacity, Accenture & AWS", date: "Jun 2026", kind: "Challenge" },
  { title: "Mathematical Foundations for Cryptography", issuer: "University of Colorado (Coursera)", date: "Nov 2026", kind: "Course" },
  { title: "NoSQL Databases", issuer: "IBM (Coursera)", date: "Nov 2026", kind: "Course" },
  { title: "Programming with Java", issuer: "Amazon (Coursera)", date: "Nov 2026", kind: "Course" },
  { title: "Automata and Computability", issuer: "BITS Pilani (Coursera)", date: "Nov 2026", kind: "Course" },
  { title: "Leadership and Influencing", issuer: "Google (Coursera)", date: "Nov 2026", kind: "Course" },
];
