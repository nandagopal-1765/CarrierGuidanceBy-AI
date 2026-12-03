import { useCallback, useEffect, useMemo, useState } from 'react';
import { BrainCircuit, History, Trash2, UserPlus, ClipboardCheck, AlertTriangle, LogOut } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { assess, type Assessment, type SkillScores, type Student } from '@/lib/careers';
import RegisterStudent from '@/components/RegisterStudent';
import AssessmentResults from '@/components/AssessmentResults';
import AuthScreen from '@/components/AuthScreen';

type Tab = 'register' | 'results';

type SessionState =
  | { status: 'loading' }
  | { status: 'signed-out' }
  | { status: 'signed-in'; email: string };

export default function App() {
  const [session, setSession] = useState<SessionState>({ status: 'loading' });
  const [student, setStudent] = useState<Student | null>(null);
  const [history, setHistory] = useState<Student[]>([]);
  const [tab, setTab] = useState<Tab>('register');
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [dbError, setDbError] = useState<string | null>(null);

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(
        nextSession
          ? { status: 'signed-in', email: nextSession.user.email ?? '' }
          : { status: 'signed-out' }
      );
    });
    supabase.auth.getSession().then(({ data }) => {
      setSession(
        data.session
          ? { status: 'signed-in', email: data.session.user.email ?? '' }
          : { status: 'signed-out' }
      );
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const loadHistory = useCallback(async () => {
    if (session.status !== 'signed-in') return;
    setLoadingHistory(true);
    setDbError(null);
    const { data, error } = await supabase
      .from('students')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(20);
    if (error) {
      setDbError('Could not load saved profiles.');
    } else {
      setHistory(data ?? []);
    }
    setLoadingHistory(false);
  }, [session]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const handleRegister = async (
    name: string,
    department: string,
    year: number,
    skills: SkillScores
  ) => {
    const { data, error } = await supabase
      .from('students')
      .insert({
        name,
        department,
        year,
        java_skill: skills.java,
        python_skill: skills.python,
        dsa_skill: skills.dsa,
        mathematics_skill: skills.mathematics,
        networking_skill: skills.networking,
        problem_solving_skill: skills.problemSolving,
      })
      .select()
      .single();
    if (error || !data) throw new Error('insert failed');
    setStudent(data);
    setHistory((h) => [data, ...h].slice(0, 20));
    setTab('results');
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setStudent(null);
    setHistory([]);
    setTab('register');
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from('students').delete().eq('id', id);
    if (error) {
      setDbError('Could not delete the profile.');
      return;
    }
    setHistory((h) => h.filter((s) => s.id !== id));
    if (student?.id === id) {
      setStudent(null);
      setTab('register');
    }
  };

  const assessment: Assessment | null = useMemo(
    () => (student ? assess(student) : null),
    [student]
  );

  const tabClass = (active: boolean) =>
    `flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 ${
      active
        ? 'bg-teal-600 text-white shadow-md shadow-teal-600/25'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  if (session.status === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-sm text-slate-400">Loading...</p>
      </div>
    );
  }

  if (session.status === 'signed-out') {
    return <AuthScreen onAuthChange={() => setTab('register')} />;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 shadow-lg shadow-teal-600/25">
              <BrainCircuit className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900">
                AI Career Guidance
              </h1>
              <p className="text-xs text-slate-500">Skill assessment & career matching</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden max-w-[200px] truncate text-sm text-slate-500 sm:block">
              {session.email}
            </span>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-semibold text-slate-600 transition-all hover:border-red-200 hover:bg-red-50 hover:text-red-600"
            >
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </div>
          <nav className="flex gap-1 rounded-xl bg-slate-100 p-1">
            <button onClick={() => setTab('register')} className={tabClass(tab === 'register')}>
              <UserPlus className="h-4 w-4" /> Register
            </button>
            <button onClick={() => setTab('results')} className={tabClass(tab === 'results')}>
              <ClipboardCheck className="h-4 w-4" /> Assessment
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        {dbError && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <AlertTriangle className="h-4 w-4 shrink-0" /> {dbError}
          </div>
        )}

        {tab === 'register' && (
          <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
            <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="mb-1 text-xl font-bold tracking-tight text-slate-900">
                Student registration
              </h2>
              <p className="mb-8 text-sm text-slate-500">
                Enter profile details and skill scores, then run the career assessment.
              </p>
              <RegisterStudent onSubmit={handleRegister} />
            </section>

            <aside className="space-y-4 self-start rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-500">
                <History className="h-4 w-4" /> Saved profiles
              </h3>
              {loadingHistory ? (
                <p className="text-sm text-slate-400">Loading...</p>
              ) : history.length === 0 ? (
                <p className="text-sm text-slate-400">No profiles saved yet.</p>
              ) : (
                <ul className="space-y-2">
                  {history.map((s) => (
                    <li
                      key={s.id}
                      className={`group flex items-center justify-between gap-2 rounded-xl border px-3.5 py-3 transition-all duration-200 ${
                        student?.id === s.id
                          ? 'border-teal-300 bg-teal-50'
                          : 'border-slate-200 bg-white hover:border-teal-200'
                      }`}
                    >
                      <button
                        onClick={() => {
                          setStudent(s);
                          setTab('results');
                        }}
                        className="min-w-0 flex-1 text-left"
                      >
                        <p className="truncate text-sm font-semibold text-slate-800">{s.name}</p>
                        <p className="truncate text-xs text-slate-500">
                          {s.department} · Year {s.year}
                        </p>
                      </button>
                      <button
                        onClick={() => handleDelete(s.id)}
                        aria-label={`Delete ${s.name}`}
                        className="rounded-lg p-1.5 text-slate-300 transition-colors hover:bg-red-50 hover:text-red-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </aside>
          </div>
        )}

        {tab === 'results' && (
          <section>
            {assessment && student ? (
              <AssessmentResults student={student} assessment={assessment} />
            ) : (
              <div className="mx-auto max-w-md rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
                <ClipboardCheck className="mx-auto h-10 w-10 text-slate-300" />
                <h2 className="mt-4 text-lg font-semibold text-slate-700">
                  No assessment yet
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Please register a student first to see the career assessment.
                </p>
                <button
                  onClick={() => setTab('register')}
                  className="mt-6 rounded-xl bg-teal-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-teal-600/25 transition-all hover:bg-teal-700"
                >
                  Go to registration
                </button>
              </div>
            )}
          </section>
        )}
      </main>

      <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-400">
        Recommendations are based on predefined skill weights.
      </footer>
    </div>
  );
}
