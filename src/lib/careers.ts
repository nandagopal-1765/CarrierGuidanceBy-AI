export interface SkillScores {
  java: number;
  python: number;
  dsa: number;
  mathematics: number;
  networking: number;
  problemSolving: number;
}

export interface Student extends SkillScores {
  id: string;
  name: string;
  department: string;
  year: number;
  created_at: string;
}

export interface CareerWeights {
  java: number;
  python: number;
  dsa: number;
  mathematics: number;
  networking: number;
  problemSolving: number;
}

export interface Career {
  id: string;
  name: string;
  description: string;
  requiredSkills: string[];
  weights: CareerWeights;
  improvementHints: Partial<Record<keyof SkillScores, string>>;
}

export const CAREERS: Career[] = [
  {
    id: 'software-developer',
    name: 'Software Developer',
    description:
      'Designs, builds and maintains applications and systems, turning ideas into reliable software.',
    requiredSkills: ['Java', 'DSA', 'OOP', 'Problem Solving'],
    weights: {
      java: 0.3,
      python: 0.1,
      dsa: 0.25,
      mathematics: 0.1,
      networking: 0.05,
      problemSolving: 0.2,
    },
    improvementHints: {
      java: 'Improve Java programming',
      dsa: 'Improve Data Structures',
      problemSolving: 'Practice problem solving',
    },
  },
  {
    id: 'ai-engineer',
    name: 'AI Engineer',
    description:
      'Builds intelligent systems and machine learning models that learn from data.',
    requiredSkills: ['Python', 'Mathematics', 'Machine Learning', 'DSA'],
    weights: {
      java: 0.1,
      python: 0.25,
      dsa: 0.15,
      mathematics: 0.25,
      networking: 0.1,
      problemSolving: 0.15,
    },
    improvementHints: {
      python: 'Improve Python programming',
      mathematics: 'Improve Mathematics',
      dsa: 'Improve Data Structures',
      problemSolving: 'Improve problem solving',
    },
  },
  {
    id: 'data-scientist',
    name: 'Data Scientist',
    description:
      'Analyzes complex data to uncover insights and guide decision-making with statistics.',
    requiredSkills: ['Python', 'Statistics', 'Mathematics', 'DSA', 'Data Analysis'],
    weights: {
      java: 0.1,
      python: 0.25,
      dsa: 0.15,
      mathematics: 0.3,
      networking: 0.05,
      problemSolving: 0.15,
    },
    improvementHints: {
      python: 'Improve Python programming',
      mathematics: 'Improve Mathematics and Statistics',
      dsa: 'Improve Data Structures',
      problemSolving: 'Improve analytical thinking',
    },
  },
  {
    id: 'cybersecurity-analyst',
    name: 'Cybersecurity Analyst',
    description:
      'Protects networks and systems from threats, monitoring and responding to attacks.',
    requiredSkills: ['Networking', 'Security Fundamentals', 'Python', 'Problem Solving'],
    weights: {
      java: 0.1,
      python: 0.1,
      dsa: 0.15,
      mathematics: 0.1,
      networking: 0.3,
      problemSolving: 0.25,
    },
    improvementHints: {
      networking: 'Improve Computer Networking',
      dsa: 'Improve Data Structures',
      python: 'Improve Python programming',
      problemSolving: 'Improve problem solving',
    },
  },
];

export function calculateMatchScore(skills: SkillScores, career: Career): number {
  return (
    skills.java * career.weights.java +
    skills.python * career.weights.python +
    skills.dsa * career.weights.dsa +
    skills.mathematics * career.weights.mathematics +
    skills.networking * career.weights.networking +
    skills.problemSolving * career.weights.problemSolving
  );
}

export interface Assessment {
  results: Array<{ career: Career; score: number; improvements: string[] }>;
  best: { career: Career; score: number };
}

export function assess(skills: SkillScores): Assessment {
  const results = CAREERS.map((career) => {
    const improvements = (Object.keys(career.improvementHints) as Array<keyof SkillScores>)
      .filter((skill) => skills[skill] < 70)
      .map((skill) => career.improvementHints[skill] as string);
    return { career, score: calculateMatchScore(skills, career), improvements };
  }).sort((a, b) => b.score - a.score);

  return { results, best: results[0] };
}

export const SKILL_LABELS: Array<{ key: keyof SkillScores; label: string }> = [
  { key: 'java', label: 'Java' },
  { key: 'python', label: 'Python' },
  { key: 'dsa', label: 'DSA' },
  { key: 'mathematics', label: 'Mathematics' },
  { key: 'networking', label: 'Networking' },
  { key: 'problemSolving', label: 'Problem Solving' },
];
