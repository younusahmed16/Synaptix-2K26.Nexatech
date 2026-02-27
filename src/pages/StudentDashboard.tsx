import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../components/ui/button';

export default function StudentDashboard() {
  const [user, setUser] = useState<any>(null);
  const [opportunities, setOpportunities] = useState<any[]>([]);
  const [matches, setMatches] = useState<any[]>([]);
  const [loadingMatch, setLoadingMatch] = useState<number | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      fetchOpportunities();
      fetchMatches(parsedUser.id);
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const fetchOpportunities = async () => {
    try {
      const res = await fetch('/api/opportunities');
      if (res.ok) {
        setOpportunities(await res.json());
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchMatches = async (userId: number) => {
    try {
      const res = await fetch(`/api/matches/${userId}`);
      if (res.ok) {
        setMatches(await res.json());
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleMatch = async (oppId: number) => {
    setLoadingMatch(oppId);
    try {
      const res = await fetch('/api/match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, opportunityId: oppId })
      });
      if (res.ok) {
        fetchMatches(user.id);
      } else {
        const err = await res.json();
        alert(err.error || 'Failed to calculate match');
      }
    } catch (err) {
      console.error(err);
      alert('Network error');
    }
    setLoadingMatch(null);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Student Dashboard</h1>
          <Button variant="outline" onClick={() => { localStorage.removeItem('user'); navigate('/login'); }}>
            Logout
          </Button>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
              <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">Your Matches</h2>
              {matches.length === 0 ? (
                <p className="text-slate-500 dark:text-slate-400">No matches calculated yet. Explore opportunities below.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {matches.map(match => (
                    <div key={match.id} className="flex flex-col p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-bold text-lg text-slate-900 dark:text-white leading-tight">{match.title}</h3>
                          <p className="text-sm font-medium text-primary mt-1">{match.company}</p>
                        </div>
                        <div className={`flex flex-col items-center justify-center w-14 h-14 shrink-0 rounded-full border-4 ${match.score >= 80 ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400' : match.score >= 60 ? 'border-amber-500 text-amber-600 dark:text-amber-400' : 'border-slate-300 text-slate-600 dark:text-slate-400'}`}>
                          <span className="text-lg font-bold">{match.score}</span>
                        </div>
                      </div>
                      
                      <div className="flex-grow bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 mb-4">
                        <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">AI Analysis</h4>
                        <p className="text-sm text-slate-700 dark:text-slate-300 line-clamp-3">{match.explanation}</p>
                      </div>
                      
                      {match.missingSkills && match.missingSkills.length > 0 && (
                        <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
                          <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Skill Gaps</h4>
                          <div className="flex flex-wrap gap-1.5">
                            {match.missingSkills.map((skill: string) => (
                              <span key={skill} className="text-[11px] px-2 py-1 bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 rounded-md border border-amber-200 dark:border-amber-800/30">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
              <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">Available Opportunities</h2>
              {opportunities.length === 0 ? (
                <p className="text-slate-500 dark:text-slate-400">No opportunities available right now.</p>
              ) : (
                <div className="space-y-4">
                  {opportunities.map(opp => {
                    const hasMatch = matches.some(m => m.opportunityId === opp.id);
                    return (
                      <div key={opp.id} className="p-4 border border-slate-200 dark:border-slate-700 rounded-xl flex justify-between items-center">
                        <div>
                          <h3 className="font-semibold text-slate-900 dark:text-white">{opp.title}</h3>
                          <p className="text-sm text-slate-500">{opp.company}</p>
                          <div className="flex gap-2 mt-2">
                            {opp.requiredSkills.map((skill: string) => (
                              <span key={skill} className="text-xs px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-md text-slate-600 dark:text-slate-300">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                        <Button 
                          onClick={() => handleMatch(opp.id)} 
                          disabled={hasMatch || loadingMatch === opp.id}
                          variant={hasMatch ? "outline" : "default"}
                        >
                          {loadingMatch === opp.id ? 'Analyzing...' : hasMatch ? 'Matched' : 'Calculate Match'}
                        </Button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
              <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">Your Profile</h2>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl uppercase">
                  {user.name.substring(0, 2)}
                </div>
                <div>
                  <h3 className="font-medium text-slate-900 dark:text-white">{user.name}</h3>
                  <p className="text-sm text-slate-500">{user.email}</p>
                </div>
              </div>
              <div className="mb-4">
                <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Your Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {user.skills.map((skill: string) => (
                    <span key={skill} className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-md">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">Profile Completion</span>
                  <span className="font-medium text-primary">85%</span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full w-[85%]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
