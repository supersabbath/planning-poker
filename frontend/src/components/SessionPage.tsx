import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSessionStore } from '../store/sessionStore';
import { useSocket } from '../hooks/useSocket';
import SessionHeader from './SessionHeader';
import ParticipantList from './ParticipantList';
import VotingGrid from './VotingGrid';
import CardDeck from './CardDeck';
import HostControls from './HostControls';

export default function SessionPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { session, myId } = useSessionStore();
  const { joinSession, vote, reveal, reset } = useSocket();
  const [selectedCard, setSelectedCard] = useState<string | null>(null);

  useEffect(() => {
    if (!session && id) {
      const savedName = localStorage.getItem('pp-name');
      if (savedName) {
        joinSession(savedName, id);
      } else {
        navigate('/');
      }
    }
  }, []);

  useEffect(() => {
    if (session && !session.revealed) {
      setSelectedCard(null);
    }
  }, [session?.revealed]);

  if (!session || !myId) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">
        Connecting...
      </div>
    );
  }

  const participants = Object.values(session.participants);
  const me = session.participants[myId];
  const isHost = me?.isHost ?? false;
  const allVoted = participants.length > 0 && participants.every((p) => p.vote !== null);

  function handleVote(card: string) {
    if (!session || session.revealed) return;
    setSelectedCard(card);
    vote(session.id, card);
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white p-4 md:p-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <SessionHeader sessionId={session.id} />

        <section>
          <h2 className="text-xs uppercase text-slate-500 font-semibold mb-3 tracking-wider">
            Participants ({participants.length})
          </h2>
          <ParticipantList participants={participants} myId={myId} revealed={session.revealed} />
        </section>

        <section>
          <h2 className="text-xs uppercase text-slate-500 font-semibold mb-4 tracking-wider">
            {session.revealed ? 'Results' : 'Votes'}
          </h2>
          <div className="flex justify-center">
            <VotingGrid participants={participants} myId={myId} revealed={session.revealed} />
          </div>
        </section>

        {!session.revealed && (
          <section>
            <h2 className="text-xs uppercase text-slate-500 font-semibold mb-4 tracking-wider">
              Pick your card
            </h2>
            <CardDeck selectedCard={selectedCard} onVote={handleVote} disabled={session.revealed} />
          </section>
        )}

        {isHost && (
          <section>
            <HostControls
              revealed={session.revealed}
              onReveal={() => reveal(session.id)}
              onReset={() => reset(session.id)}
              allVoted={allVoted}
            />
          </section>
        )}
      </div>
    </div>
  );
}
