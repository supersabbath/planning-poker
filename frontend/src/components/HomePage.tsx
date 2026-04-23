import { useState } from 'react';
import { useSocket } from '../hooks/useSocket';
import { useSessionStore } from '../store/sessionStore';

export default function HomePage() {
  const [createName, setCreateName] = useState(localStorage.getItem('pp-name') ?? '');
  const [joinName, setJoinName] = useState(localStorage.getItem('pp-name') ?? '');
  const [joinCode, setJoinCode] = useState('');
  const { createSession, joinSession } = useSocket();
  const error = useSessionStore((s) => s.error);
  const setError = useSessionStore((s) => s.setError);

  function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!createName.trim()) return;
    setError(null);
    createSession(createName.trim());
  }

  function handleJoin(e: React.FormEvent) {
    e.preventDefault();
    if (!joinName.trim() || !joinCode.trim()) return;
    setError(null);
    joinSession(joinName.trim(), joinCode.trim());
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-indigo-400">Planning Poker</h1>
          <p className="text-slate-400 mt-2">Estimate story points together, in real time</p>
        </div>

        {error && (
          <div className="bg-red-900/50 border border-red-500 text-red-300 rounded-lg p-3 text-sm">
            {error}
          </div>
        )}

        <div className="bg-slate-800 rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-slate-200">Create a session</h2>
          <form onSubmit={handleCreate} className="space-y-3">
            <input
              type="text"
              placeholder="Your name"
              value={createName}
              onChange={(e) => setCreateName(e.target.value)}
              className="w-full bg-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2 rounded-lg transition-colors"
            >
              Create Session
            </button>
          </form>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-slate-200">Join a session</h2>
          <form onSubmit={handleJoin} className="space-y-3">
            <input
              type="text"
              placeholder="Your name"
              value={joinName}
              onChange={(e) => setJoinName(e.target.value)}
              className="w-full bg-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="text"
              placeholder="Session code"
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
              maxLength={6}
              className="w-full bg-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 tracking-widest uppercase"
            />
            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2 rounded-lg transition-colors"
            >
              Join Session
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
