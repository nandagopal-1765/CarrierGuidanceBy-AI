import { Award, CheckCircle2, TrendingUp, XCircle } from 'lucide-react';
import type { Assessment, Student } from '@/lib/careers';

interface Props {
  student: Student;
  assessment: Assessment;
}

function scoreColor(score: number): string {
  if (score >= 75) return 'text-emerald-600';
  if (score >= 50) return 'text-amber-600';
  return 'text-red-500';
}

function scoreBar(score: number): string {
  if (score >= 75) return 'bg-emerald-500';
  if (score >= 50) return 'bg-amber-500';
  return 'bg-red-400';
}

export default function AssessmentResults({ student, assessment }: Props) {
  const { results, best } = assessment;

  return (
    <div className="space-y-8">
      <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-teal-600 to-emerald-700 p-8 text-white shadow-xl shadow-teal-700/20">
        <div className="flex items-center gap-3 text-teal-100">
          <Award className="h-5 w-5" />
          <span className="text-sm font-semibold uppercase tracking-wider">Best match</span>
        </div>
        <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{best.career.name}</h2>
            <p className="mt-1 text-teal-100">
              {student.name} · {student.department} · Year {student.year}
            </p>
          </div>
          <div className="text-5xl font-bold tabular-nums sm:text-6xl">
            {best.score.toFixed(1)}
            <span className="text-2xl font-medium text-teal-200">%</span>
          </div>
        </div>
        <p className="mt-4 text-sm text-teal-100/90">
          Recommendation based on predefined skill weights.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
          All career matches
        </h3>
        {results.map(({ career, score, improvements }, index) => (
          <div
            key={career.id}
            className={`rounded-2xl border p-6 transition-all duration-200 ${
              index === 0
                ? 'border-teal-300 bg-teal-50/60 shadow-md shadow-teal-600/5'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-lg font-semibold text-slate-900">{career.name}</h4>
                  {index === 0 && (
                    <span className="rounded-full bg-teal-600 px-2.5 py-0.5 text-xs font-semibold text-white">
                      Top match
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-slate-500">{career.description}</p>
              </div>
              <span className={`text-2xl font-bold tabular-nums ${scoreColor(score)}`}>
                {score.toFixed(1)}%
              </span>
            </div>

            <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full ${scoreBar(score)} transition-all duration-700`}
                style={{ width: `${score}%` }}
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {career.requiredSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="mt-4 border-t border-slate-100 pt-4">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
                <TrendingUp className="h-3.5 w-3.5" /> Improvement areas
              </p>
              {improvements.length > 0 ? (
                <ul className="mt-2 space-y-1">
                  {improvements.map((tip) => (
                    <li key={tip} className="flex items-center gap-2 text-sm text-slate-600">
                      <XCircle className="h-4 w-4 shrink-0 text-amber-500" /> {tip}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 flex items-center gap-2 text-sm font-medium text-emerald-600">
                  <CheckCircle2 className="h-4 w-4" /> Your core skills are good!
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
