import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc, query, orderBy } from 'firebase/firestore';
import { db } from './firebase';

const getRef = (uid) => collection(db, 'users', uid, 'problems');

export const fetchProblems = async (uid) => {
  const q = query(getRef(uid), orderBy('dateAdded', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

export const addProblem = (uid, data) =>
  addDoc(getRef(uid), { ...data, dateAdded: new Date(), lastUpdated: new Date() });

export const updateProblem = (uid, id, data) =>
  updateDoc(doc(db, 'users', uid, 'problems', id), { ...data, lastUpdated: new Date() });

export const deleteProblem = (uid, id) =>
  deleteDoc(doc(db, 'users', uid, 'problems', id));
