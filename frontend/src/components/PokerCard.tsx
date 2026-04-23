interface PokerCardProps {
  value: string | null;
  revealed: boolean;
  isMe?: boolean;
  selected?: boolean;
}

export default function PokerCard({ value, revealed, isMe, selected }: PokerCardProps) {
  const hasVoted = value !== null;
  const showValue = revealed && hasVoted && value !== '__voted__';

  return (
    <div className="relative w-14 h-20" style={{ perspective: '600px' }}>
      <div
        className="w-full h-full transition-transform duration-500 relative"
        style={{
          transformStyle: 'preserve-3d',
          transform: showValue ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* Back (question mark face) */}
        <div
          className={`absolute inset-0 rounded-lg flex items-center justify-center text-lg font-bold backface-hidden border-2
            ${hasVoted ? 'bg-indigo-700 border-indigo-400' : 'bg-slate-700 border-slate-600'}
            ${isMe && selected ? 'ring-2 ring-yellow-400' : ''}
          `}
          style={{ backfaceVisibility: 'hidden' }}
        >
          {hasVoted ? (isMe ? '✓' : '?') : '—'}
        </div>

        {/* Front (value face) */}
        <div
          className="absolute inset-0 rounded-lg flex items-center justify-center text-xl font-bold border-2 bg-white text-slate-900 border-indigo-300"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          {value === '__voted__' ? '?' : value}
        </div>
      </div>
    </div>
  );
}
