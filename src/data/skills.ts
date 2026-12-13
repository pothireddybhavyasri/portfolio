export interface SkillCategory {
  category: string;
  note: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'Programming Languages',
    note: 'Core coursework, problem solving, and project implementation',
    skills: ['Java', 'JavaScript', 'TypeScript', 'Python', 'C', 'C++', 'SQL', 'Dart'],
  },
  {
    category: 'Frontend Development',
    note: 'Component-based web interfaces and responsive layouts',
    skills: ['HTML', 'CSS', 'React.js', 'Next.js', 'Tailwind CSS', 'Flutter'],
  },
  {
    category: 'Backend Development',
    note: 'REST APIs, validation, and document-processing endpoints',
    skills: ['Node.js', 'Express.js', 'FastAPI'],
  },
  {
    category: 'Databases',
    note: 'Relational schemas, document stores, and managed backends',
    skills: ['MongoDB', 'MySQL', 'PostgreSQL', 'SQLite', 'Supabase'],
  },
  {
    category: 'Tools & Platforms',
    note: 'Version control, deployment, testing, and development tooling',
    skills: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Docker', 'Vitest'],
  },
];

export interface LearningArea {
  title: string;
  focus: string;
}

export const learningAreas: LearningArea[] = [
  {
    title: 'Data Structures & Algorithms',
    focus:
      'Practicing problem solving in Java—arrays, strings, trees, recursion, and complexity analysis.',
  },
  {
    title: 'Full-Stack Development',
    focus:
      'Understanding how frontend state, API validation, authentication, and databases connect end to end.',
  },
  {
    title: 'AI/ML & Generative AI',
    focus:
      'Exploring LLM APIs, OCR document pipelines, and building transparent human-reviewable workflows.',
  },
  {
    title: 'Cloud Computing',
    focus:
      'Learning deployment workflows, container basics, and how cloud utilization and cost telemetry work.',
  },
];
