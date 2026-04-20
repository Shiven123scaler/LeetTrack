import { useProblems } from '../hooks/useProblems';
import { useStats } from '../hooks/useStats';
import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import LoadingSpinner from '../components/LoadingSpinner';

function Dashboard() {
  const { problems, loading } = useProblems();
  const stats = useStats(problems);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800">Your Progress</h1>
        <Link
          to="/problems/add"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 shadow-md transition-colors"
        >
          + Add Problem
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-10">
        <StatCard label="Total Solved" value={stats.total} color="text-blue-600" icon="🎯" />
        <StatCard label="Easy" value={stats.byDifficulty.Easy || 0} color="text-green-500" icon="🟢" />
        <StatCard label="Medium" value={stats.byDifficulty.Medium || 0} color="text-yellow-500" icon="🟡" />
        <StatCard label="Hard" value={stats.byDifficulty.Hard || 0} color="text-red-500" icon="🔴" />
        <StatCard label="To Revisit" value={stats.toRevisit} color="text-purple-500" icon="🔁" />
      </div>

      {/* Topic Breakdown */}
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold mb-6 text-gray-700">Topic Breakdown</h3>
        <div className="space-y-4">
          {Object.entries(stats.byTopic).length > 0 ? (
            Object.entries(stats.byTopic)
              .sort((a, b) => b[1] - a[1])
              .map(([topic, count]) => (
                <div key={topic}>
                  <div className="flex justify-between text-sm font-medium mb-1">
                    <span className="text-gray-700">{topic}</span>
                    <span className="text-gray-500">{count} solved</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2.5">
                    <div
                      className="bg-blue-500 h-2.5 rounded-full transition-all duration-500"
                      style={{ width: `${Math.max((count / stats.total) * 100, 4)}%` }}
                    />
                  </div>
                </div>
              ))
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-400 text-lg">No topics solved yet.</p>
              <Link
                to="/problems/add"
                className="text-blue-600 hover:underline mt-2 inline-block font-medium"
              >
                Add your first problem →
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
