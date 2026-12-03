import { useState } from 'react';
import { UserRound, GraduationCap } from 'lucide-react';
import { SKILL_LABELS, type SkillScores } from '@/lib/careers';

interface Props {
  onSubmit: (name: string, department: string, year: number, skills: SkillScores) => Promise<void>;
}

const SKILL_INFO: Record<string, string> = {
  Java: 'Object-oriented programming language',
  Python: 'Scripting and data / AI language',
  DSA: 'Data structures and algorithms',
  Mathematics: 'Maths, logic and statistics',
  Networking: 'Computer networks and protocols',
  'Problem Solving': 'Analytical and algorithmic thinking',
};

export default function RegisterStudent({ onSubmit }: Props) {
  const [name, setName] = useState('');
  const [department, setDepartment] = useState('');
  const [year, setYear] = useState(1);
  const [skills, setSkills] = useState<SkillScores>({
    java: 50,
    python: 50,
    dsa: 50,
    mathematics: 50,
    networking: 50,
    problemSolving: 50,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const setSkill = (key: keyof SkillScores, value: number) =>
    setSkills((s) => ({ ...s, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !department.trim()) {
      setError('Please enter both name and department.');
      return;
    }
    setError(null);
    setSaving(true);
    try {
      await onSubmit(name.trim(), department.trim(), year, skills);
    } catch (err) {
      setError('Could not save the profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 ' +
    'placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20';

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 flex items-center gap-2 text-sm font-medium text-slate-700">
            <UserRound className="h-4 w-4 text-teal-600" /> Student name
          </span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Aarav Sharma"
            className={inputClass}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 flex items-center gap-2 text-sm font-medium text-slate-700">
            <GraduationCap className="h-4 w-4 text-teal-600" /> Department
          </span>
          <input
            type="text"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            placeholder="e.g. Computer Science"
            className={inputClass}
          />
        </label>
      </div>

      <div>
        <span className="mb-2 block text-sm font-medium text-slate-700">Academic year</span>
        <div className="grid grid-cols-5 gap-2">
          {[1, 2, 3, 4, 5].map((y) => (
            <button
              key={y}
              type="button"
              onClick={() => setYear(y)}
              className={`rounded-lg border py-2.5 text-sm font-semibold transition-all duration-200 ${
                year === y
                  ? 'border-teal-600 bg-teal-600 text-white shadow-md shadow-teal-600/20'
                  : 'border-slate-300 bg-white text-slate-600 hover:border-teal-400 hover:text-teal-700'
              }`}
            >
              Year {y}
            </button>
          ))}
        </div>
      </div>

      <div>
        <span className="mb-4 block text-sm font-medium text-slate-700">
          Skill scores <span className="font-normal text-slate-500">(0 - 100)</span>
        </span>
        <div className="space-y-5">
          {SKILL_LABELS.map(({ key, label }) => (
            <div key={key}>
              <div className="mb-1 flex items-baseline justify-between">
                <span className="text-sm font-medium text-slate-800">
                  {label}
                  <span className="ml-2 hidden text-xs font-normal text-slate-400 sm:inline">
                    {SKILL_INFO[label]}
                  </span>
                </span>
                <span
                  className={`ml-2 w-10 text-right text-sm font-semibold tabular-nums ${
                    skills[key] >= 70 ? 'text-emerald-600' : 'text-slate-500'
                  }`}
                >
                  {skills[key]}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={skills[key]}
                onChange={(e) => setSkill(key, Number(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-teal-600"
                style={{
                  background: `linear-gradient(to right, ${
                    skills[key] >= 70 ? '#059669' : '#0d9488'
                  } ${skills[key]}%, #e2e8f0 ${skills[key]}%)`,
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="w-full rounded-xl bg-teal-600 py-3.5 text-base font-semibold text-white shadow-lg shadow-teal-600/25 transition-all duration-200 hover:bg-teal-700 hover:shadow-teal-700/30 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-10"
      >
        {saving ? 'Saving...' : 'Register & Run Assessment'}
      </button>
    </form>
  );
}
