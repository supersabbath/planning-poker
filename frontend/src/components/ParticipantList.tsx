import { Participant } from '../types';

interface Props {
  participants: Participant[];
  myId: string;
  revealed: boolean;
}

export default function ParticipantList({ participants, myId, revealed }: Props) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {participants.map((p) => (
        <div
          key={p.id}
          className={`flex items-center gap-2 bg-slate-800 rounded-lg px-3 py-2 text-sm ${
            p.id === myId ? 'ring-1 ring-indigo-400' : ''
          }`}
        >
          {p.isHost && <span className="text-yellow-400 text-xs">👑</span>}
          <span className="text-slate-200">{p.name}</span>
          {p.vote !== null ? (
            revealed ? (
              <span className="bg-indigo-600 text-white text-xs px-1.5 py-0.5 rounded font-mono">
                {p.vote === '__voted__' ? '?' : p.vote}
              </span>
            ) : (
              <span className="text-emerald-400 text-xs font-semibold">✓</span>
            )
          ) : (
            <span className="text-slate-500 text-xs">...</span>
          )}
        </div>
      ))}
    </div>
  );
}
