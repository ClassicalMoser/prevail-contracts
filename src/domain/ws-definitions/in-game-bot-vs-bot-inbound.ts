import type { EmptyObject } from '@domain/schemas';
import type { z } from 'zod';

/** Discriminated inbound message types for a bot-vs-bot game WebSocket. */
type InGameBotVsBotInboundType =
  | 'step'
  | 'requestGameSnapshot'
  | 'requestGameRecord';

/**
 * Inbound envelope from the client watching a bot-vs-bot game.
 *
 * `step`: play one bot choice, for whichever side the prompt belongs to.
 * The server streams the choice and the effects that follow it.
 * Do not resend a step that is still in progress: each one plays the next choice.
 * `requestGameSnapshot`: ask for the current authoritative game state.
 * Server replies with outbound `gameSnapshot`.
 * `requestGameRecord`: ask for the whole game, to rebuild the board and the log.
 * Server replies with outbound `gameRecord`.
 */
type InGameBotVsBotInboundMessage =
  | { type: 'step'; payload: EmptyObject }
  | { type: 'requestGameSnapshot'; payload: EmptyObject }
  | { type: 'requestGameRecord'; payload: EmptyObject };

/** Zod validators for each inbound envelope variant. */
interface InGameBotVsBotInboundValidators {
  step: z.ZodSchema<EmptyObject>;
  requestGameSnapshot: z.ZodSchema<EmptyObject>;
  requestGameRecord: z.ZodSchema<EmptyObject>;
}

export type {
  InGameBotVsBotInboundMessage,
  InGameBotVsBotInboundType,
  InGameBotVsBotInboundValidators,
};
