import { useParams, useNavigate } from 'react-router-dom';
import { useProblems } from '../hooks/useProblems';
import ProblemForm from '../components/ProblemForm';

function EditProblem() {
  const { id } = useParams();
  const { problems, update, loading } = useProblems();
  const navigate = useNavigate();

  const problem = problems.find(p => p.id === id);

  const handleSubmit = async (data) => {
    await update(id, data);
    navigate('/problems');
  };

  if (loading) return <div className="p-10 text-center">Loading Problem...</div>;
  if (!problem) return <div className="p-10 text-center text-red-500">Problem not found.</div>;

  return (
    <ProblemForm 
      title="Edit Problem" 
      initialData={problem} 
      onSubmit={handleSubmit} 
      onCancel={() => navigate('/problems')} 
    />
  );
}

export default EditProblem;
