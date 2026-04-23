import { useState } from 'react';

interface Props {
  sessionId: string;
}

export default function SessionHeader({ sessionId }: Props) {
  const [copied, setCopied] = useState(false);

  function copyCode() {
    navigator.clipboard.writeText(sessionId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="flex items-center justify-between">
      <h1 className="text-2xl font-bold text-indigo-400">Planning Poker</h1>
      <button
        onClick={copyCode}
        className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 rounded-lg px-4 py-2 transition-colors"
      >
        <span className="text-slate-400 text-sm">Session:</span>
        <span className="font-mono font-bold text-white tracking-widest">{sessionId}</span>
        <span className="text-slate-400 text-xs">{copied ? '✓ Copied' : '📋'}</span>
      </button>
    </div>
  );
}
