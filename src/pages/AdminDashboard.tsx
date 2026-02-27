import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';

export default function AdminDashboard() {
  const [user, setUser] = useState<any>(null);
  const [students, setStudents] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      if (parsedUser.role !== 'admin') {
        navigate(parsedUser.role === 'student' ? '/dashboard/student' : '/dashboard/recruiter');
        return;
      }
      setUser(parsedUser);
      fetchStudents();
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const fetchStudents = async () => {
    try {
      const res = await fetch('/api/admin/students');
      if (res.ok) {
        setStudents(await res.json());
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Admin Dashboard</h1>
          <Button variant="outline" onClick={() => { localStorage.removeItem('user'); navigate('/login'); }}>
            Logout
          </Button>
        </div>
        
        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">Registered Students</h2>
          
          {students.length === 0 ? (
            <p className="text-slate-500 dark:text-slate-400">No students registered yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700">
                    <th className="py-4 px-4 font-medium text-slate-500 dark:text-slate-400">ID</th>
                    <th className="py-4 px-4 font-medium text-slate-500 dark:text-slate-400">Name</th>
                    <th className="py-4 px-4 font-medium text-slate-500 dark:text-slate-400">Email</th>
                    <th className="py-4 px-4 font-medium text-slate-500 dark:text-slate-400">Skills</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student) => (
                    <tr key={student.id} className="border-b border-slate-100 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-colors">
                      <td className="py-4 px-4 text-slate-900 dark:text-white">#{student.id}</td>
                      <td className="py-4 px-4 font-medium text-slate-900 dark:text-white">{student.name}</td>
                      <td className="py-4 px-4 text-slate-600 dark:text-slate-400">{student.email}</td>
                      <td className="py-4 px-4">
                        <div className="flex flex-wrap gap-2">
                          {student.skills.map((skill: string) => (
                            <span key={skill} className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-md">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
