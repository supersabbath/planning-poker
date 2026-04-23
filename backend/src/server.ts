import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

const app = express();
app.use(cors());

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: 'http://localhost:5173', methods: ['GET', 'POST'] },
});

interface Participant {
  id: string;
  name: string;
  vote: string | null;
  isHost: boolean;
}

interface Session {
  id: string;
  hostId: string;
  revealed: boolean;
  participants: Record<string, Participant>;
}

const sessions = new Map<string, Session>();

function generateId(): string {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

function broadcastSession(session: Session, revealVotes: boolean) {
  const payload: Session = {
    ...session,
    participants: Object.fromEntries(
      Object.entries(session.participants).map(([id, p]) => [
        id,
        {
          ...p,
          vote: revealVotes ? p.vote : p.vote !== null ? '__voted__' : null,
        },
      ])
    ),
  };
  io.to(session.id).emit('session-updated', payload);
}

io.on('connection', (socket) => {
  socket.on('create-session', ({ name }: { name: string }) => {
    const sessionId = generateId();
    const participant: Participant = {
      id: socket.id,
      name,
      vote: null,
      isHost: true,
    };
    const session: Session = {
      id: sessionId,
      hostId: socket.id,
      revealed: false,
      participants: { [socket.id]: participant },
    };
    sessions.set(sessionId, session);
    socket.join(sessionId);
    socket.emit('joined', { sessionId, participantId: socket.id });
    broadcastSession(session, false);
  });

  socket.on('join-session', ({ name, sessionId }: { name: string; sessionId: string }) => {
    const session = sessions.get(sessionId.toUpperCase());
    if (!session) {
      socket.emit('error', { message: 'Session not found' });
      return;
    }
    const participant: Participant = {
      id: socket.id,
      name,
      vote: null,
      isHost: false,
    };
    session.participants[socket.id] = participant;
    socket.join(sessionId.toUpperCase());
    socket.emit('joined', { sessionId: session.id, participantId: socket.id });
    broadcastSession(session, session.revealed);
  });

  socket.on('vote', ({ sessionId, vote }: { sessionId: string; vote: string }) => {
    const session = sessions.get(sessionId);
    if (!session || !session.participants[socket.id]) return;
    session.participants[socket.id].vote = vote;
    broadcastSession(session, session.revealed);
  });

  socket.on('reveal', ({ sessionId }: { sessionId: string }) => {
    const session = sessions.get(sessionId);
    if (!session || session.hostId !== socket.id) return;
    session.revealed = true;
    broadcastSession(session, true);
  });

  socket.on('reset', ({ sessionId }: { sessionId: string }) => {
    const session = sessions.get(sessionId);
    if (!session || session.hostId !== socket.id) return;
    session.revealed = false;
    for (const p of Object.values(session.participants)) {
      p.vote = null;
    }
    broadcastSession(session, false);
  });

  socket.on('disconnecting', () => {
    for (const room of socket.rooms) {
      const session = sessions.get(room);
      if (!session) continue;
      delete session.participants[socket.id];

      if (Object.keys(session.participants).length === 0) {
        sessions.delete(room);
        continue;
      }

      if (session.hostId === socket.id) {
        const nextHost = Object.values(session.participants)[0];
        nextHost.isHost = true;
        session.hostId = nextHost.id;
      }

      broadcastSession(session, session.revealed);
    }
  });
});

const PORT = 3001;
httpServer.listen(PORT, () => {
  console.log(`Planning poker server running on http://localhost:${PORT}`);
});
