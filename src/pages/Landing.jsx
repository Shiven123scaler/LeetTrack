import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Landing() {
  const { user } = useAuth();

  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col">
      {/* Hero Section */}
      <section className="flex-grow flex flex-col items-center justify-center text-center px-4 py-20 bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="max-w-3xl">
          <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
            Master DSA with
            <span className="text-blue-600"> Strategic Tracking</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Stop random grinding. Track your problems by topic, difficulty, and confidence.
            Build your trajectory and ace the interviews.
          </p>
          <Link
            to={user ? '/dashboard' : '/login'}
            className="bg-blue-600 text-white px-10 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl inline-block"
          >
            {user ? 'Go to Dashboard' : 'Get Started for Free'}
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Everything you need to track your DSA journey
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Log in 30 Seconds</h3>
              <p className="text-gray-600">Add a solved problem with title, topic, difficulty, and notes instantly.</p>
            </div>
            <div className="text-center p-6 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Visual Dashboard</h3>
              <p className="text-gray-600">See your progress at a glance — stats by topic, difficulty breakdown, and more.</p>
            </div>
            <div className="text-center p-6 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Smart Filtering</h3>
              <p className="text-gray-600">Filter and search your problems by topic, difficulty, status, and keywords.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Landing;
