export interface TechGroup {
  label: string;
  items: string[];
}

export interface ProjectItem {
  slug: string;
  order: string;
  title: string;
  subtitle: string;
  summary: string;
  status: string;
  context: string;
  screenshot: string;
  screenshotAlt: string;
  screenshotCaption: string;
  secondaryScreenshot?: string;
  secondaryScreenshotAlt?: string;
  liveUrl?: string;
  githubUrl?: string;
  technologies: string[];
  technologyGroups: TechGroup[];
  features: string[];
  problemExplored: string;
  storyTitle: string;
  storyParagraphs: string[];
  whatItTaughtMe: string;
  technicalDecisions: string[];
  limitationsAndLearning: string[];
  nextImprovements: string[];
  verificationNote?: string;
}

export const featuredProjects: ProjectItem[] = [
  {
    slug: 'careeros',
    order: '01',
    title: 'CareerOS',
    subtitle: 'Bringing a Student’s Career Journey Together',
    summary:
      'An AI-powered career operating system connecting student profiles, skill-gap analysis, learning roadmaps, project tracking, internship opportunities, and interview preparation.',
    status: 'Live Prototype · Demo Mode Available',
    context: 'Full-Stack Web Application · Individual Exploration',
    screenshot: '/images/projects/careeros.png',
    screenshotAlt:
      'CareerOS web interface showing the Connected Career Intelligence overview and Demo Mode entry',
    screenshotCaption:
      'CareerOS landing experience and Connected Career Intelligence overview.',
    liveUrl: 'https://career-os-theta-rust.vercel.app/',
    githubUrl: 'https://github.com/pothireddybhavyasri/CareerOS',
    technologies: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'Gemini AI',
      'Zod',
      'Recharts',
    ],
    technologyGroups: [
      {
        label: 'Verified Application Stack',
        items: [
          'Next.js 16',
          'React 19',
          'TypeScript',
          'Tailwind CSS v4',
          'Supabase (@supabase/ssr & supabase-js)',
          'Google Gemini (@google/genai)',
          'Zod',
          'React Hook Form',
          'Recharts',
          'Framer Motion',
        ],
      },
    ],
    features: [
      'Student profile & onboarding flow connected across career modules',
      'Skill-gap identification and personalized learning roadmaps',
      'Project tracking, internship discovery, and application tracking',
      'AI-assisted career guidance and interview preparation workspace',
      'Demo Mode for trying the platform without completing account setup',
    ],
    problemExplored:
      'Students prepare for internships and placements across disconnected tools—DSA platforms, scattered learning links, GitHub repositories, and separate application trackers—making it difficult to see what to focus on next.',
    storyTitle: 'CareerOS — Bringing a Student’s Career Journey Together',
    storyParagraphs: [
      'I started noticing how many different places students use to prepare for their careers.',
      'DSA practice happens on one platform. Learning resources are somewhere else. Projects live on GitHub. Internship applications are tracked separately, and students often struggle to understand what they should focus on next.',
      'The problem wasn’t necessarily a lack of resources. It was the difficulty of connecting all these activities into a clear career journey.',
      'I wanted to explore whether these disconnected activities could be brought together.',
      'That idea led me to work on CareerOS, an AI-powered career operating system designed around a student’s journey.',
      'Instead of treating learning, projects and opportunities as separate activities, I explored bringing them into one platform through student profiles, skill-gap identification, learning roadmaps, project tracking, internship opportunities and interview preparation.',
      'I also wanted users to experience the platform without having to complete a lengthy setup process. This led to the inclusion of Demo Mode.',
      'One important learning during this project was understanding the difference between generating a working feature and understanding how it actually works. I used AI-assisted coding during development, but I don’t want to stop at getting the application running.',
      'My next challenge is to understand the implementation more deeply, test the functionality and become confident explaining the decisions behind the application.',
    ],
    whatItTaughtMe:
      'Building a product is not just about adding features. It is about understanding the problem, connecting different user needs and continuously questioning whether the solution actually helps.',
    technicalDecisions: [
      'Centralized the student profile as a shared context so changes to skills and goals inform roadmaps, readiness indicators, and next-step suggestions.',
      'Added a dedicated Demo Mode path alongside Supabase authentication so visitors and recruiters can inspect the dashboard without creating an account.',
      'Used Zod schemas with React Hook Form to validate onboarding and authentication inputs before server actions run.',
    ],
    limitationsAndLearning: [
      'AI-assisted coding helped move faster across a multi-route Next.js application, which created a personal gap between getting features working and fully mastering every internal layer.',
      'End-to-end verification across all authenticated Supabase and Gemini flows requires deeper manual and automated test coverage.',
    ],
    nextImprovements: [
      'Trace and document every route, server action, and AI prompt flow line by line to explain each architectural choice confidently.',
      'Expand automated tests around schema validation, roadmap generation, and Demo Mode state transitions.',
    ],
    verificationNote:
      'Built with AI-assisted development workflows; actively reviewing and testing internal flows.',
  },
  {
    slug: 'cloudcost-guardian',
    order: '02',
    title: 'CloudCost Guardian',
    subtitle: 'Looking Beyond Cloud Usage',
    summary:
      'A cloud resource utilization and cost optimization dashboard that flags underutilized resources, estimates monthly rightsizing savings, and exports optimization reports to CSV.',
    status: 'Live Demo · Synthetic Telemetry Mode',
    context: 'Full-Stack Web & FinOps Exploration',
    screenshot: '/images/projects/cloudcost-guardian.png',
    screenshotAlt:
      'CloudCost Guardian executive dashboard displaying projected monthly spend, identified savings, idle resources, and telemetry charts in Synthetic Telemetry Mode',
    screenshotCaption:
      'CloudCost Guardian dashboard running in Synthetic Telemetry Mode with CSV export and idle detection.',
    liveUrl: 'https://frontend-seven-eta-22.vercel.app/dashboard',
    githubUrl: 'https://github.com/pothireddybhavyasri/cloudcost-guardian',
    technologies: [
      'Next.js 15',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'Recharts',
      'Zod',
      'Vitest',
      'Go (Optional Backend)',
    ],
    technologyGroups: [
      {
        label: 'Actively Used in Deployed Web App',
        items: [
          'Next.js 15 (App Router & /api/v1/* Route Handlers)',
          'React 19',
          'TypeScript 5.7',
          'Tailwind CSS',
          'Recharts',
          'Zustand & SWR',
          'Zod & React Hook Form',
          'Vitest (Engine Unit Tests)',
        ],
      },
      {
        label: 'Included in Repository for Local / Container Setup',
        items: [
          'Go 1.23 (Gin, GORM) REST API in backend/',
          'PostgreSQL / TimescaleDB (PG15)',
          'Redis 7',
          'Docker Compose',
          'GitHub Actions CI',
        ],
      },
    ],
    features: [
      'Idle resource detection flagging CPU utilization below 5% (and memory below 15%) over 7+ days, stopped instances, or unattached storage',
      'Monthly rightsizing savings estimates calculated as hourly cost difference × 720 hours',
      'Threshold alerts and utilization trend visualizations across simulated AWS, Azure, and GCP inventory',
      'Downloadable CSV reports for both resource inventory and optimization recommendations',
    ],
    problemExplored:
      'Cloud platforms make spinning up compute and storage effortless, but forgotten unattached volumes, stopped VMs, and consistently underutilized instances often stay hidden inside raw billing totals.',
    storyTitle: 'CloudCost Guardian — Looking Beyond Cloud Usage',
    storyParagraphs: [
      'Cloud infrastructure makes it easy to create and manage resources, but keeping track of whether those resources are actually being used is another challenge.',
      'An unattached storage volume or a stopped virtual machine can remain unnoticed. Resources with consistently low utilisation can also indicate opportunities for optimisation.',
      'I wanted to explore how a system could make these situations easier to identify.',
      'That led me to work on CloudCost Guardian, a cloud cost optimisation platform.',
      'Rather than simply presenting cloud-related information in a dashboard, I focused on identifying potentially wasteful resources and making the information useful for decision-making.',
      'One decision was to introduce a detection rule that flags resources with CPU utilisation below 5% over seven days. This provides a consistent starting point for identifying potentially underutilised resources.',
      'I also explored how rightsizing opportunities could be represented through estimated cost differences. For monthly estimates, the calculation uses an hourly cost difference multiplied by 720 hours.',
      'Another important part was making the results useful beyond the dashboard, which led to CSV export functionality.',
      'The project helped me explore how monitoring data, resource identification and cost calculations can come together in a practical application.',
    ],
    whatItTaughtMe:
      'Displaying data is only one part of building a useful engineering solution. The real value comes from identifying meaningful patterns and turning them into information that supports better decisions.',
    technicalDecisions: [
      'Defined explicit, testable idle rules in lib/guardian-engine.ts: flagging compute/database instances with CPU < 5% and memory < 15% for >= 7 days, stopped instances, or unattached storage.',
      'Standardized monthly savings estimates using (currentHourlyCost - suggestedHourlyCost) * 720 hours and covered the rule engine with Vitest unit tests.',
      'Exposed CSV export endpoints (/api/v1/export/csv) so teams can inspect inventory and recommendations outside the web UI.',
    ],
    limitationsAndLearning: [
      'The live Vercel deployment operates on synthetic telemetry (syntheticDataMode) via Next.js route handlers rather than connecting to live AWS, Azure, or GCP billing accounts.',
      'While the repository includes a Go API, TimescaleDB, Redis, and Docker Compose setup for local orchestration, the public web deployment is self-contained in the Next.js app.',
    ],
    nextImprovements: [
      'Connect read-only cloud billing or metrics exports to replace synthetic telemetry with real sample datasets.',
      'Wire the optional Go + TimescaleDB backend in a hosted container environment to persist historical utilization metrics across sessions.',
    ],
    verificationNote:
      'Live dashboard displays synthetic/simulated multi-cloud telemetry for demonstration; no live cloud-provider credentials are connected.',
  },
  {
    slug: 'procurement-pilot',
    order: '03',
    title: 'Procurement Pilot',
    subtitle: 'Turning Documents into Reviewable Information',
    summary:
      'A Smart India Hackathon 2026 internal-selection prototype (Team Ace Azael, SIH26100) for GeM bid compliance checking combining OCR, deterministic rules, AI explanations, and officer review workflows.',
    status: 'SIH 2026 Internal Selection Shortlist · Team Ace Azael',
    context: 'Smart India Hackathon 2026 (SIH26100) · Team Project',
    screenshot: '/images/projects/procurement-pilot.png',
    screenshotAlt:
      'Procurement Pilot web interface for SIH26100 GeM bid compliance checking by Team Ace Azael',
    screenshotCaption:
      'Procurement Pilot landing and workflow overview for SIH26100 (Team Ace Azael).',
    liveUrl: 'https://procurement-pilot-sih.vercel.app/',
    technologies: [
      'Python',
      'FastAPI',
      'Tesseract OCR',
      'pdf2image',
      'pypdf',
      'SQLite',
      'Simulated Registry Adapters',
    ],
    technologyGroups: [
      {
        label: 'Document Processing & Backend',
        items: ['Python', 'FastAPI', 'Tesseract OCR', 'pdf2image', 'pypdf', 'SQLite (Audit Storage)'],
      },
      {
        label: 'AI & Prototype Integrations',
        items: [
          'Cerebras gpt-oss-120b (explored for clause explanation)',
          'Simulated Registry Adapters (GSTN, Income Tax, MCA21, Udyam, EPFO, ESIC)',
        ],
      },
    ],
    features: [
      'PDF ingestion and OCR extraction workflow using Tesseract, pdf2image, and pypdf',
      '15 deterministic compliance checks separating rule-based scoring from AI clause explanations',
      'Human-in-the-loop officer actions: Qualify, Request Clarification, Mark Non-Compliant, and Hold for Review',
      'SQLite-backed audit trail recording officer decisions and written override reasons',
      'Simulated registry adapters built specifically for prototype demonstration',
    ],
    problemExplored:
      'Government procurement bid verification requires extracting requirements from dense PDFs, checking multiple compliance conditions, and ensuring an accountable human officer—not an opaque model—makes the final call.',
    storyTitle: 'Procurement Pilot — Turning Documents into Reviewable Information',
    storyParagraphs: [
      'Procurement bid verification involves more than simply reading a document. Important requirements need to be identified, information needs to be extracted, and different compliance conditions need to be evaluated before a decision can be made.',
      'I explored this problem while working on Procurement Pilot for the Smart India Hackathon internal selection process.',
      'The idea was to build a system that could help simplify the process of reviewing procurement documents.',
      'One of the challenges was dealing with information contained in PDF documents. Instead of treating documents as ordinary text, the solution needed a document-processing workflow.',
      'I explored OCR and text extraction using Tesseract, pdf2image and pypdf, with FastAPI supporting the backend.',
      'Another important consideration was how the system should present its decisions.',
      'A procurement workflow cannot simply produce a result without allowing someone to review it. So the application includes actions such as Qualify, Request Clarification, Mark Non-Compliant and Hold for Review.',
      'I also had to consider the limitations of external integrations. Since live registry access was not available for every integration, simulated registry adapters were used for the prototype rather than presenting them as actual production connections.',
      'The project helped me understand that automation in a decision-making process should not remove the need for review and accountability.',
    ],
    whatItTaughtMe:
      'Building an AI-assisted application is not only about extracting information or generating results. It is also about making the process understandable, reviewable and transparent.',
    technicalDecisions: [
      'Separated deterministic pass/flag/fail compliance checks in code from natural-language explanations so the language model explains findings without inventing scores.',
      'Built explicit officer review states (Qualify, Request Clarification, Mark Non-Compliant, Hold for Review) backed by SQLite audit logging.',
      'Implemented simulated registry adapters so the end-to-end workflow could be demonstrated cleanly without falsifying live government API access.',
    ],
    limitationsAndLearning: [
      'Built as a student team prototype (Team Ace Azael) for Smart India Hackathon 2026 internal selection (Problem Statement SIH26100); shortlisted internally rather than a national-level award.',
      'External registry checks rely on simulated adapters because live production APIs (GSTN, MCA21, EPFO, etc.) are restricted.',
    ],
    nextImprovements: [
      'Connect authenticated sandbox or official verification APIs where permissions become available.',
      'Improve OCR accuracy and layout parsing on scanned multi-column tender tables.',
    ],
    verificationNote:
      'Team project (Team Ace Azael · formerly ClauseGuard) for SIH 2026 internal selection; external registry checks use simulated adapters.',
  },
  {
    slug: 'student-task-manager',
    order: '04',
    title: 'Student Task Manager',
    subtitle: 'Turning Everyday Tasks into a Structured Workflow',
    summary:
      'A responsive Flutter & Dart task management application using Provider state management, input validation for priorities and due dates, and a REST API demonstration screen.',
    status: 'Completed Academic Project · Source on GitHub',
    context: 'Flutter & Dart Application · Individual Project',
    screenshot: '/images/projects/student-task-manager.jpg',
    screenshotAlt:
      'Student Task Manager desktop layout showing task summary cards, search bar, and task card',
    screenshotCaption:
      'Desktop dashboard layout from the Student Task Manager Flutter application.',
    secondaryScreenshot: '/images/projects/student-task-manager-mobile.jpeg',
    secondaryScreenshotAlt:
      'Student Task Manager mobile layout showing stacked summary cards, search, and high-priority task badge',
    githubUrl: 'https://github.com/pothireddybhavyasri/student_task_manager',
    technologies: ['Flutter', 'Dart', 'Provider', 'Material 3', 'HTTP Package', 'Google Fonts'],
    technologyGroups: [
      {
        label: 'Verified Flutter Stack',
        items: [
          'Flutter (Material 3)',
          'Dart',
          'Provider (ChangeNotifier)',
          'http (^1.2.0)',
          'google_fonts',
        ],
      },
    ],
    features: [
      'Create, edit, search, complete, and delete academic tasks',
      'Form validation for task titles, descriptions, priority levels, and due dates',
      'Live summary counters (Total, Pending, Completed, High Priority) driven by Provider',
      'Responsive layout adapting between compact mobile and multi-column wide layouts',
      'External REST API demonstration screen using http and FutureBuilder',
    ],
    problemExplored:
      'Academic deadlines, assignments, and priorities quickly pile up; I wanted to explore how a focused Flutter application handles state management, validation, and responsive layouts cleanly.',
    storyTitle: 'Student Task Manager — Turning Everyday Tasks into a Structured Workflow',
    storyParagraphs: [
      'Managing academic tasks sounds simple until deadlines, priorities and multiple activities start adding up.',
      'I wanted to explore how a simple mobile application could make everyday task management more organised.',
      'This led me to develop Student Task Manager using Flutter and Dart.',
      'I focused on the essential operations students would expect: adding tasks, searching for them, marking them complete and deleting them.',
      'But managing the task information was only one part of the application. I also wanted tasks to have meaningful priority and due-date information, so I included validation to handle these inputs.',
      'As the application needed to manage changing task information, I used Provider for state management. This allowed me to explore how application state and the user interface work together.',
      'I also considered how the application would behave across different screen sizes. Instead of keeping the same layout everywhere, I introduced a responsive layout that changes from a list to a two-column grid at a width of 600 pixels.',
      'An HTTP API demonstration provided another opportunity to explore communication between a Flutter application and an external service.',
    ],
    whatItTaughtMe:
      'Even a relatively small application involves several engineering decisions. User interaction, state management, validation and responsive design all contribute to whether an application is actually convenient to use.',
    technicalDecisions: [
      'Used Provider (TaskProvider extending ChangeNotifier) to keep task list updates, completion toggles, and title search synchronized across summary cards and task cards.',
      'Added form validation on task creation and editing screens for non-empty titles, description length, priority selection, and due-date input.',
      'Structured named routes (/, /add-task, /edit-task, /api-demo) and a separate ApiDemoScreen to practice asynchronous FutureBuilder error and loading states.',
    ],
    limitationsAndLearning: [
      'Tasks are stored in memory only during the active session; local persistent storage (such as shared_preferences or SQLite) and offline sync are not implemented.',
      'Due date is currently a validated text input rather than a native calendar date-picker widget, and the previously shared Vercel link is inactive (404), so source is linked directly via GitHub.',
    ],
    nextImprovements: [
      'Add local persistence with shared_preferences or a local database so tasks survive app restarts.',
      'Replace the text due-date input with a native Material date picker and update widget tests to match the redesigned summary cards.',
    ],
    verificationNote:
      'In-memory state only (no local database persistence). Verified screenshots captured from the repository.',
  },
];
