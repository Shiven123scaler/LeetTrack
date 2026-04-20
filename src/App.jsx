import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ProblemList from './pages/ProblemList';
import AddProblem from './pages/AddProblem';
import EditProblem from './pages/EditProblem';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            
            <Route path="/problems" element={
              <ProtectedRoute>
                <ProblemList />
              </ProtectedRoute>
            } />
            
            <Route path="/problems/add" element={
              <ProtectedRoute>
                <AddProblem />
              </ProtectedRoute>
            } />
            
            <Route path="/problems/:id/edit" element={
              <ProtectedRoute>
                <EditProblem />
              </ProtectedRoute>
            } />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
