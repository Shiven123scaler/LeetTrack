import { useMemo } from 'react';

export function useStats(problems) {
  return useMemo(() => {
    const solved = problems.filter(p => p.status === 'Solved');
    
    const total = solved.length;
    
    const byDifficulty = ['Easy', 'Medium', 'Hard'].reduce((acc, d) => {
      acc[d] = solved.filter(p => p.difficulty === d).length;
      return acc;
    }, {});
    
    const byTopic = solved.reduce((acc, p) => {
      acc[p.topic] = (acc[p.topic] || 0) + 1;
      return acc;
    }, {});
    
    const toRevisit = problems.filter(p => p.status === 'Revisit').length;
    
    return { total, byDifficulty, byTopic, toRevisit };
  }, [problems]);
}
