export interface Participant {
  id: string;
  name: string;
  vote: string | null; // null = not voted, '__voted__' = voted but hidden, string = actual value
  isHost: boolean;
}

export interface Session {
  id: string;
  hostId: string;
  revealed: boolean;
  participants: Record<string, Participant>;
}

export const FIBONACCI_DECK = ['0', '1', '2', '3', '5', '8', '13', '21', '34', '55', '89', '?'];
