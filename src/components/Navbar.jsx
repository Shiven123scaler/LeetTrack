import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center sticky top-0 z-50">
      <Link to="/" className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition-colors">
        🚀 LeetTrack
      </Link>
      <div className="flex items-center space-x-4">
        {user ? (
          <>
            <Link to="/dashboard" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
              Dashboard
            </Link>
            <Link to="/problems" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
              Problems
            </Link>
            <Link to="/problems/add" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
              + Add
            </Link>
            <span className="text-gray-400">|</span>
            <span className="text-sm text-gray-500 hidden sm:inline">{user.email}</span>
            <button
              onClick={handleLogout}
              className="text-red-500 hover:text-red-700 font-medium transition-colors"
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 font-medium transition-colors"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
