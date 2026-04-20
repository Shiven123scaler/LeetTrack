import { Link } from 'react-router-dom';
import DifficultyBadge from './DifficultyBadge';
import ConfidenceBadge from './ConfidenceBadge';

const statusColors = {
  Solved: 'bg-emerald-100 text-emerald-700',
  Attempted: 'bg-orange-100 text-orange-700',
  Revisit: 'bg-purple-100 text-purple-700',
};

function ProblemCard({ problem, onEdit, onDelete }) {
  const handleDelete = () => {
    if (window.confirm(`Delete "${problem.title}"? This cannot be undone.`)) {
      onDelete(problem.id);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:shadow-md transition-shadow">
      <div className="flex-grow">
        <div className="flex items-center gap-3 mb-2">
          {problem.url ? (
            <a
              href={problem.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg font-bold text-gray-800 hover:text-blue-600 transition-colors"
            >
              {problem.title}
            </a>
          ) : (
            <h4 className="text-lg font-bold text-gray-800">{problem.title}</h4>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2 mt-2">
          <DifficultyBadge difficulty={problem.difficulty} />
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
            {problem.topic}
          </span>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[problem.status] || 'bg-gray-100 text-gray-700'}`}>
            {problem.status}
          </span>
          <ConfidenceBadge level={problem.confidence} />
        </div>
        {problem.notes && (
          <p className="text-sm text-gray-500 mt-2 line-clamp-1">{problem.notes}</p>
        )}
      </div>
      <div className="flex gap-3 items-center shrink-0">
        <Link
          to={`/problems/${problem.id}/edit`}
          className="text-sm text-gray-500 hover:text-blue-600 font-medium transition-colors"
        >
          ✏️ Edit
        </Link>
        <button
          onClick={handleDelete}
          className="text-sm text-gray-500 hover:text-red-600 font-medium transition-colors"
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}

export default ProblemCard;
