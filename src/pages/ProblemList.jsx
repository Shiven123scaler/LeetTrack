import { useProblems } from '../hooks/useProblems';
import { useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import ProblemCard from '../components/ProblemCard';
import FilterBar from '../components/FilterBar';
import LoadingSpinner from '../components/LoadingSpinner';

function ProblemList() {
  const { problems, loading, remove } = useProblems();
  const [filters, setFilters] = useState({ topic: '', difficulty: '', status: '' });
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return problems
      .filter(p => !filters.topic || p.topic === filters.topic)
      .filter(p => !filters.difficulty || p.difficulty === filters.difficulty)
      .filter(p => !filters.status || p.status === filters.status)
      .filter(p => p.title.toLowerCase().includes(search.toLowerCase()));
  }, [problems, filters, search]);

  const handleDelete = useCallback((id) => {
    remove(id);
  }, [remove]);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800">Problem Log</h1>
        <Link
          to="/problems/add"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          + Add Problem
        </Link>
      </div>

      <FilterBar
        filters={filters}
        setFilters={setFilters}
        search={search}
        setSearch={setSearch}
      />

      <div className="space-y-4">
        {filtered.map(problem => (
          <ProblemCard
            key={problem.id}
            problem={problem}
            onDelete={handleDelete}
          />
        ))}

        {filtered.length === 0 && problems.length > 0 && (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">No problems match your filters.</p>
            <button
              onClick={() => { setFilters({ topic: '', difficulty: '', status: '' }); setSearch(''); }}
              className="text-blue-600 hover:underline mt-2 font-medium"
            >
              Clear all filters
            </button>
          </div>
        )}

        {problems.length === 0 && (
          <div className="text-center py-16">
            <p className="text-5xl mb-4">📝</p>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No problems yet!</h3>
            <p className="text-gray-500 mb-6">Start tracking your DSA journey by adding your first problem.</p>
            <Link
              to="/problems/add"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors inline-block"
            >
              Add Your First Problem
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProblemList;
