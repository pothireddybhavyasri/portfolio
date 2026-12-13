export interface ExperienceItem {
  id: string;
  category: 'Hackathon' | 'Internship & Training' | 'Campus & Community';
  title: string;
  organization: string;
  period?: string;
  summary: string;
  details: string[];
  linkLabel?: string;
  linkUrl?: string;
}

export const experienceItems: ExperienceItem[] = [
  {
    id: 'sih-2026',
    category: 'Hackathon',
    title: 'Smart India Hackathon 2026 — Internal Selection Shortlist',
    organization: 'Team Ace Azael · Problem Statement SIH26100',
    period: '2026',
    summary:
      'Collaborated with Team Ace Azael on Procurement Pilot (formerly ClauseGuard), an AI-assisted GeM bid compliance verification prototype shortlisted during our college internal selection round.',
    details: [
      'Explored PDF ingestion and OCR extraction with Tesseract, pdf2image, and pypdf on a FastAPI backend.',
      'Designed officer review states (Qualify, Request Clarification, Mark Non-Compliant, Hold for Review) with SQLite audit logging and simulated registry adapters.',
    ],
    linkLabel: 'View Live Prototype',
    linkUrl: 'https://procurement-pilot-sih.vercel.app/',
  },
  {
    id: 'agentx-james',
    category: 'Hackathon',
    title: 'AgentX Hackathon — Winner (170+ Participating Teams)',
    organization: 'Team Project · JAMES (Joint Autonomous Multimodal Execution System)',
    period: '2026',
    summary:
      'Part of the team behind JAMES, a multimodal AI assistant combining camera, voice, manuals, sensor logs, and repair history across a multi-agent workflow with a rule-based safety gate.',
    details: [
      'Explored multi-agent coordination and rule-based safety gating in a competitive hackathon environment.',
      'Repository forked and maintained for reference on GitHub.',
    ],
    linkLabel: 'View Repository',
    linkUrl: 'https://github.com/pothireddybhavyasri/james',
  },
  {
    id: 'gcp-genai-internship',
    category: 'Internship & Training',
    title: 'Google Cloud Generative AI Virtual Internship',
    organization: 'SmartBridge · SmartInternz · Google Cloud',
    period: 'Completed Jan 2026',
    summary:
      'Completed structured virtual internship training focused on Google Cloud fundamentals and Generative AI workflows across 45+ hands-on labs (50+ hours).',
    details: [
      'Practiced prompt design, foundational cloud concepts, and guided lab exercises.',
    ],
  },
  {
    id: 'training-certifications',
    category: 'Internship & Training',
    title: 'Technical Coursework & Structured Practice',
    organization: 'Coursera · Gradious · Apna College',
    period: '2025 — 2026',
    summary:
      'Complemented college coursework with structured programs covering Python fundamentals, AI essentials, Java DSA, and full-stack web development.',
    details: [
      'Google AI Essentials & Crash Course on Python (Google / Coursera, 2025).',
      'Gradious Training Program (Selected Participant — DSA) and Sigma by Apna College (MERN Stack, DSA & Java).',
    ],
  },
  {
    id: 'campus-activities',
    category: 'Campus & Community',
    title: 'Technical Events & Student Clubs',
    organization: 'ACE Engineering College, Hyderabad',
    period: '2025 — Present',
    summary:
      'Contributed to campus technical events and student communities alongside B.Tech Computer Science studies.',
    details: [
      'Topic Curator (Magazine & Blogging Wing) — Eloquence Club (Aug 2025 – Present).',
      'Event Coordinator — Solution Sprint 2025, supporting coding rounds and operations for 450+ participants (Jan 2025).',
      'Team Member (Event Management & Marketing) — TEDxACE: Bedrock & Beyond (Mar 2025).',
    ],
  },
];

export interface FoundationalRepo {
  name: string;
  summary: string;
  stack: string[];
  url: string;
}

export const foundationalRepos: FoundationalRepo[] = [
  {
    name: 'basic-java-coding',
    summary: 'Daily Java programming and DSA problem-solving practice.',
    stack: ['Java', 'DSA'],
    url: 'https://github.com/pothireddybhavyasri/basic-java-coding',
  },
  {
    name: 'Flight-booking-system',
    summary: 'Normalized SQL database schema for airline reservations and transactions.',
    stack: ['SQL', 'DBMS'],
    url: 'https://github.com/pothireddybhavyasri/Flight-booking-system',
  },
  {
    name: 'RestaurantMenu',
    summary: 'Java Swing desktop GUI for menu ordering and bill calculation.',
    stack: ['Java', 'Swing'],
    url: 'https://github.com/pothireddybhavyasri/RestaurantMenu',
  },
  {
    name: 'resume_ats_score_checker',
    summary: 'Java Swing/AWT desktop utility matching resume text against job keywords.',
    stack: ['Java', 'Swing', 'AWT'],
    url: 'https://github.com/pothireddybhavyasri/resume_ats_score_checker',
  },
];
