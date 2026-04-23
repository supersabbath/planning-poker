interface Props {
  revealed: boolean;
  onReveal: () => void;
  onReset: () => void;
  allVoted: boolean;
}

export default function HostControls({ revealed, onReveal, onReset, allVoted }: Props) {
  return (
    <div className="flex gap-3 justify-center">
      {!revealed ? (
        <button
          onClick={onReveal}
          disabled={!allVoted}
          className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
            allVoted
              ? 'bg-amber-500 hover:bg-amber-400 text-white'
              : 'bg-slate-700 text-slate-500 cursor-not-allowed'
          }`}
        >
          {allVoted ? 'Reveal Cards' : 'Waiting for votes...'}
        </button>
      ) : (
        <button
          onClick={onReset}
          className="px-6 py-2 rounded-lg font-semibold bg-slate-600 hover:bg-slate-500 text-white transition-colors"
        >
          New Round
        </button>
      )}
    </div>
  );
}
