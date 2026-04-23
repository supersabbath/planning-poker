import { useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { useNavigate } from 'react-router-dom';
import { useSessionStore } from '../store/sessionStore';
import { Session } from '../types';

let socket: Socket | null = null;

function getSocket(): Socket {
  if (!socket) {
    socket = io('http://localhost:3001');
  }
  return socket;
}

export function useSocket() {
  const { setSession, setMyId, setMyName, setError } = useSessionStore();
  const navigate = useNavigate();
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const s = getSocket();

    s.on('session-updated', (session: Session) => {
      setSession(session);
    });

    s.on('joined', ({ sessionId, participantId }: { sessionId: string; participantId: string }) => {
      setMyId(participantId);
      navigate(`/session/${sessionId}`);
    });

    s.on('error', ({ message }: { message: string }) => {
      setError(message);
    });

    return () => {
      s.off('session-updated');
      s.off('joined');
      s.off('error');
      initialized.current = false;
    };
  }, [setSession, setMyId, setError, navigate]);

  function createSession(name: string) {
    setMyName(name);
    localStorage.setItem('pp-name', name);
    getSocket().emit('create-session', { name });
  }

  function joinSession(name: string, sessionId: string) {
    setMyName(name);
    localStorage.setItem('pp-name', name);
    getSocket().emit('join-session', { name, sessionId });
  }

  function vote(sessionId: string, card: string) {
    getSocket().emit('vote', { sessionId, vote: card });
  }

  function reveal(sessionId: string) {
    getSocket().emit('reveal', { sessionId });
  }

  function reset(sessionId: string) {
    getSocket().emit('reset', { sessionId });
  }

  return { createSession, joinSession, vote, reveal, reset };
}
