import { useParams } from 'react-router-dom';

export default function MatchInsights() {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-12">
      <div className="container mx-auto px-4 md:px-6">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">Match Insights</h1>
        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
          <p className="text-slate-600 dark:text-slate-400 mb-4">Detailed breakdown for match ID: {id}</p>
          <div className="p-6 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl border border-indigo-100 dark:border-indigo-800/50">
            <h3 className="font-semibold text-indigo-900 dark:text-indigo-300 mb-2">AI Explanation</h3>
            <p className="text-indigo-800 dark:text-indigo-400">
              "You are a strong match due to your advanced Python and ML background. Strengthening Docker and CI/CD could increase your score significantly."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
