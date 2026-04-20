import { useNavigate } from 'react-router-dom';
import { useProblems } from '../hooks/useProblems';
import ProblemForm from '../components/ProblemForm';

function AddProblem() {
  const { add } = useProblems();
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    await add(data);
    navigate('/problems');
  };

  return (
    <ProblemForm 
      title="Add New Problem" 
      onSubmit={handleSubmit} 
      onCancel={() => navigate('/problems')} 
    />
  );
}

export default AddProblem;
