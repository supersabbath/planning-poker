import { FIBONACCI_DECK } from '../types';

interface Props {
  selectedCard: string | null;
  onVote: (card: string) => void;
  disabled: boolean;
}

export default function CardDeck({ selectedCard, onVote, disabled }: Props) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {FIBONACCI_DECK.map((card) => (
        <button
          key={card}
          onClick={() => onVote(card)}
          disabled={disabled}
          className={`w-12 h-16 rounded-lg font-bold text-lg transition-all border-2
            ${
              selectedCard === card
                ? 'bg-indigo-600 border-indigo-400 text-white scale-110 shadow-lg shadow-indigo-900'
                : 'bg-slate-700 border-slate-600 text-slate-200 hover:bg-slate-600 hover:border-slate-400'
            }
            ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
          `}
        >
          {card}
        </button>
      ))}
    </div>
  );
}
