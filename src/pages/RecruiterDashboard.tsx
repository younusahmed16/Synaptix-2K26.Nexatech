import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../components/ui/button';

export default function RecruiterDashboard() {
  const [user, setUser] = useState<any>(null);
  const [opportunities, setOpportunities] = useState<any[]>([]);
  const [selectedOpp, setSelectedOpp] = useState<number | null>(null);
  const [matches, setMatches] = useState<any[]>([]);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editForm, setEditForm] = useState({ name: '', company: '', contactPreferences: '' });
  const [isSaving, setIsSaving] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState<any | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      if (parsedUser.role !== 'recruiter') {
        navigate('/dashboard/student');
        return;
      }
      setUser(parsedUser);
      fetchOpportunities(parsedUser.id);
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const fetchOpportunities = async (recruiterId: number) => {
    try {
      const res = await fetch(`/api/opportunities/recruiter/${recruiterId}`);
      if (res.ok) {
        setOpportunities(await res.json());
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchMatchesForOpp = async (oppId: number) => {
    setSelectedOpp(oppId);
    try {
      const res = await fetch(`/api/matches/opportunity/${oppId}`);
      if (res.ok) {
        setMatches(await res.json());
      }
    } catch (err) {
      console.error(err);
    }
  };

  const openEditProfile = () => {
    setEditForm({
      name: user.name || '',
      company: user.company || '',
      contactPreferences: user.contactPreferences || ''
    });
    setIsEditingProfile(true);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await fetch(`/api/users/${user.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm)
      });
      if (res.ok) {
        const updatedUser = await res.json();
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
        setIsEditingProfile(false);
      } else {
        alert('Failed to update profile');
      }
    } catch (err) {
      console.error(err);
      alert('Network error');
    }
    setIsSaving(false);
  };

  if (!user) return null;

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-12">
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 max-w-sm w-full animate-in fade-in zoom-in duration-200">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Confirm Logout</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-6 text-sm">Are you sure you want to log out of your recruiter account?</p>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowLogoutConfirm(false)}>
                Cancel
              </Button>
              <Button variant="default" className="bg-red-600 hover:bg-red-700 text-white" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      )}

      {selectedCandidate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 max-w-lg w-full animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Candidate Profile</h3>
              <button onClick={() => setSelectedCandidate(null)} className="text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl uppercase shrink-0">
                  {selectedCandidate.name.substring(0, 2)}
                </div>
                <div>
                  <h4 className="font-semibold text-xl text-slate-900 dark:text-white">{selectedCandidate.name}</h4>
                  <p className="text-slate-500">{selectedCandidate.email}</p>
                </div>
              </div>
              
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Technical Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedCandidate.skills.map((skill: string) => (
                    <span key={skill} className="text-sm px-3 py-1.5 bg-primary/10 text-primary rounded-lg">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Match Analysis</h4>
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-2xl font-bold text-primary">{selectedCandidate.score}%</div>
                  <div className="text-sm font-medium text-slate-500">Overall Match Score</div>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {selectedCandidate.explanation}
                </div>
              </div>
              
              <div className="pt-4 flex justify-end">
                <Button onClick={() => setSelectedCandidate(null)}>Close Profile</Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Recruiter Dashboard</h1>
          <Button variant="outline" onClick={() => setShowLogoutConfirm(true)}>
            Logout
          </Button>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
              <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">Active Opportunities</h2>
              {opportunities.length === 0 ? (
                <p className="text-slate-500 dark:text-slate-400">No opportunities posted yet.</p>
              ) : (
                <div className="space-y-4">
                  {opportunities.map(opp => (
                    <div key={opp.id} className="p-4 border border-slate-200 dark:border-slate-700 rounded-xl flex justify-between items-center">
                      <div>
                        <h3 className="font-semibold text-slate-900 dark:text-white">{opp.title}</h3>
                        <p className="text-sm text-slate-500">{opp.company}</p>
                      </div>
                      <Button 
                        variant={selectedOpp === opp.id ? "default" : "outline"}
                        onClick={() => fetchMatchesForOpp(opp.id)}
                      >
                        View Candidates
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {selectedOpp && (
              <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
                <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">Ranked Candidates</h2>
                {matches.length === 0 ? (
                  <p className="text-slate-500 dark:text-slate-400">No candidates have matched with this opportunity yet.</p>
                ) : (
                  <div className="space-y-4">
                    {matches.map(match => (
                      <div key={match.id} className="p-4 border border-slate-200 dark:border-slate-700 rounded-xl">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <button 
                              onClick={() => setSelectedCandidate(match)}
                              className="font-semibold text-lg text-slate-900 dark:text-white hover:text-primary dark:hover:text-primary transition-colors text-left"
                            >
                              {match.name}
                            </button>
                            <p className="text-sm text-slate-500">{match.email}</p>
                            <div className="mt-3">
                              <h4 className="text-xs font-medium text-slate-500 mb-1.5 uppercase tracking-wider">Candidate Skills</h4>
                              <div className="flex flex-wrap gap-2">
                                {match.skills.map((skill: string) => (
                                  <span key={skill} className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-md">
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-primary">{match.score}%</div>
                            <div className="text-xs text-slate-500">Match Score</div>
                          </div>
                        </div>
                        <div className="mt-4 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg text-sm text-slate-700 dark:text-slate-300">
                          <strong>AI Analysis:</strong> {match.explanation}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
              <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">Quick Actions</h2>
              <Button asChild className="w-full py-3 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors">
                <Link to="/post-opportunity">Post New Opportunity</Link>
              </Button>
            </div>
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Your Profile</h2>
                <Button variant="ghost" size="sm" onClick={openEditProfile} className="text-primary hover:text-primary/80">
                  Edit
                </Button>
              </div>
              
              {isEditingProfile ? (
                <form onSubmit={handleSaveProfile} className="space-y-4 mt-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Full Name</label>
                    <input 
                      type="text" 
                      value={editForm.name}
                      onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                      required
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary outline-none" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Company Name</label>
                    <input 
                      type="text" 
                      value={editForm.company}
                      onChange={(e) => setEditForm({...editForm, company: e.target.value})}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary outline-none" 
                      placeholder="e.g. Acme Corp"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Contact Preferences</label>
                    <input 
                      type="text" 
                      value={editForm.contactPreferences}
                      onChange={(e) => setEditForm({...editForm, contactPreferences: e.target.value})}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary outline-none" 
                      placeholder="e.g. Email only, Phone: 555-0123"
                    />
                  </div>
                  <div className="flex gap-2 pt-2">
                    <Button type="button" variant="outline" size="sm" className="flex-1" onClick={() => setIsEditingProfile(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" size="sm" className="flex-1" disabled={isSaving}>
                      {isSaving ? 'Saving...' : 'Save'}
                    </Button>
                  </div>
                </form>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl uppercase shrink-0">
                      {user.name.substring(0, 2)}
                    </div>
                    <div>
                      <h3 className="font-medium text-slate-900 dark:text-white">{user.name}</h3>
                      <p className="text-sm text-slate-500">{user.email}</p>
                    </div>
                  </div>
                  
                  {user.company && (
                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                      <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Company</h4>
                      <p className="text-sm text-slate-700 dark:text-slate-300">{user.company}</p>
                    </div>
                  )}
                  
                  {user.contactPreferences && (
                    <div className="pt-2">
                      <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Contact Preferences</h4>
                      <p className="text-sm text-slate-700 dark:text-slate-300">{user.contactPreferences}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
