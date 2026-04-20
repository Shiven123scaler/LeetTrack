import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import * as svc from '../services/problemService';

export function useProblems() {
  const { user } = useAuth();
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const data = await svc.fetchProblems(user.uid);
      setProblems(data);
    } catch (err) {
      console.error('Failed to fetch problems:', err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    load();
  }, [load]);

  const add = useCallback(async (data) => {
    await svc.addProblem(user.uid, data);
    await load();
  }, [user, load]);

  const update = useCallback(async (id, data) => {
    await svc.updateProblem(user.uid, id, data);
    await load();
  }, [user, load]);

  const remove = useCallback(async (id) => {
    await svc.deleteProblem(user.uid, id);
    await load();
  }, [user, load]);

  return { problems, loading, add, update, remove, reload: load };
}
