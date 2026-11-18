import type { EmptyObject } from '@domain/schemas';
import type { z } from 'zod';

/** Discriminated inbound message types for an in-game seat WebSocket. */
type InGameSeatInboundType =
  | 'playerChoice'
  | 'requestGameSnapshot'
  | 'requestGameRecord';

/**
 * Inbound envelope from seated clients.
 *
 * `playerChoice`: submit an authoritative choice for this seat.
 * `requestGameSnapshot`: ask for the current seat-visible game state, to catch
 * up after missed updates. Server replies with outbound `gameSnapshot`.
 * `requestGameRecord`: ask for the whole game in the seat's view, to rebuild
 * the board and the log. Server replies with outbound `gameRecord`.
 */
type InGameSeatInboundMessage<TPlayerChoice> =
  | { type: 'playerChoice'; payload: TPlayerChoice }
  | { type: 'requestGameSnapshot'; payload: EmptyObject }
  | { type: 'requestGameRecord'; payload: EmptyObject };

/** Zod validators for each inbound envelope variant. */
interface InGameSeatInboundValidators<TPlayerChoice> {
  playerChoice: z.ZodSchema<TPlayerChoice>;
  requestGameSnapshot: z.ZodSchema<EmptyObject>;
  requestGameRecord: z.ZodSchema<EmptyObject>;
}

export type {
  InGameSeatInboundMessage,
  InGameSeatInboundType,
  InGameSeatInboundValidators,
};
