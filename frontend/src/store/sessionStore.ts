import { create } from 'zustand';
import { Session } from '../types';

interface SessionState {
  session: Session | null;
  myId: string | null;
  myName: string | null;
  error: string | null;
  setSession: (session: Session) => void;
  setMyId: (id: string) => void;
  setMyName: (name: string) => void;
  setError: (error: string | null) => void;
  clearSession: () => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  session: null,
  myId: null,
  myName: null,
  error: null,
  setSession: (session) => set({ session }),
  setMyId: (myId) => set({ myId }),
  setMyName: (myName) => set({ myName }),
  setError: (error) => set({ error }),
  clearSession: () => set({ session: null, myId: null, error: null }),
}));
