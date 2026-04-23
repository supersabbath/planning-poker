import { Participant } from '../types';
import PokerCard from './PokerCard';

interface Props {
  participants: Participant[];
  myId: string;
  revealed: boolean;
}

function computeStats(participants: Participant[]) {
  const numericVotes = participants
    .map((p) => p.vote)
    .filter((v): v is string => v !== null && v !== '__voted__' && v !== '?')
    .map(Number)
    .filter((n) => !isNaN(n));

  if (numericVotes.length === 0) return { average: null, isConsensus: false };

  const average = numericVotes.reduce((a, b) => a + b, 0) / numericVotes.length;
  const isConsensus = numericVotes.every((v) => v === numericVotes[0]);
  return { average, isConsensus };
}

function isOutlier(vote: string, average: number): boolean {
  const n = Number(vote);
  if (isNaN(n)) return false;
  return Math.abs(n - average) > average * 0.5;
}

export default function VotingGrid({ participants, myId, revealed }: Props) {
  const { average, isConsensus } = computeStats(participants);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-4 justify-center">
        {participants.map((p) => {
          const outlier =
            revealed && average !== null && p.vote && p.vote !== '__voted__'
              ? isOutlier(p.vote, average)
              : false;
          const consensus = revealed && isConsensus;

          return (
            <div key={p.id} className="flex flex-col items-center gap-1">
              <div
                className={`rounded-lg p-1 ${
                  consensus
                    ? 'ring-2 ring-emerald-400'
                    : outlier
                    ? 'ring-2 ring-red-400'
                    : ''
                }`}
              >
                <PokerCard
                  value={p.vote}
                  revealed={revealed}
                  isMe={p.id === myId}
                />
              </div>
              <span className="text-xs text-slate-400 max-w-[56px] truncate">{p.name}</span>
            </div>
          );
        })}
      </div>

      {revealed && average !== null && (
        <div className="text-center bg-slate-800 rounded-lg py-3 px-6 inline-block mx-auto">
          <span className="text-slate-400 text-sm">Average: </span>
          <span className="text-white font-bold text-lg">{average.toFixed(1)}</span>
          {isConsensus && (
            <span className="ml-3 text-emerald-400 text-sm font-semibold">🎉 Consensus!</span>
          )}
        </div>
      )}
    </div>
  );
}
