import type { OpponentConnection } from '@domain/schemas';
import type { z } from 'zod';

/** Discriminated outbound message types for an in-game seat WebSocket. */
type InGameSeatOutboundType =
  | 'playerChoice'
  | 'gameEffect'
  | 'gameSnapshot'
  | 'gameRecord'
  | 'choiceRejected'
  | 'opponentConnection';

/**
 * Outbound envelope for seated clients.
 *
 * Mid-stream: projected `playerChoice` / `gameEffect` for local fold.
 * On `requestGameSnapshot`: seat-visible `gameSnapshot`, the current state, to catch up.
 * On connect and on `requestGameRecord`: `gameRecord`, the whole game in the
 * seat's view (opening state, every event so far, current state, no armies),
 * so a reload keeps the board and the log.
 * Rejected submit: `choiceRejected` to the submitter only.
 * SKETCH (see PVP-SKETCH.md): `opponentConnection` in a live PvP game, when
 * the other player connects or drops, with when an absent player forfeits.
 * A bot never drops, so vs-bot games never send it.
 */
type InGameSeatOutboundMessage<
  TPlayerChoice,
  TGameEffect,
  TGameSnapshot,
  TGameRecord,
  TChoiceRejected,
> =
  | { type: 'playerChoice'; payload: TPlayerChoice }
  | { type: 'gameEffect'; payload: TGameEffect }
  | { type: 'gameSnapshot'; payload: TGameSnapshot }
  | { type: 'gameRecord'; payload: TGameRecord }
  | { type: 'choiceRejected'; payload: TChoiceRejected }
  | { type: 'opponentConnection'; payload: OpponentConnection };

/** Zod validators for each outbound envelope variant. */
interface InGameSeatOutboundValidators<
  TPlayerChoice,
  TGameEffect,
  TGameSnapshot,
  TGameRecord,
  TChoiceRejected,
> {
  playerChoice: z.ZodSchema<TPlayerChoice>;
  gameEffect: z.ZodSchema<TGameEffect>;
  gameSnapshot: z.ZodSchema<TGameSnapshot>;
  gameRecord: z.ZodSchema<TGameRecord>;
  choiceRejected: z.ZodSchema<TChoiceRejected>;
  /** SKETCH (see PVP-SKETCH.md): the other player's presence, live PvP only. */
  opponentConnection: z.ZodSchema<OpponentConnection>;
}

export type {
  InGameSeatOutboundMessage,
  InGameSeatOutboundType,
  InGameSeatOutboundValidators,
};
