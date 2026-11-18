import type { z } from 'zod';

/** Discriminated outbound message types for an in-game seat WebSocket. */
type InGameSeatOutboundType =
  | 'playerChoice'
  | 'gameEffect'
  | 'gameSnapshot'
  | 'eventLog'
  | 'choiceRejected';

/**
 * Outbound envelope for seated clients.
 *
 * Mid-stream: projected `playerChoice` / `gameEffect` for local fold.
 * Current state / on `requestGameSnapshot`: seat-visible `gameSnapshot` for reconcile,
 * then `eventLog`: every event so far, projected for the seat, oldest first.
 * Together they restore the board and the log after a reload.
 * Rejected submit: `choiceRejected` to the submitter only.
 */
type InGameSeatOutboundMessage<
  TPlayerChoice,
  TGameEffect,
  TGameSnapshot,
  TEventLog,
  TChoiceRejected,
> =
  | { type: 'playerChoice'; payload: TPlayerChoice }
  | { type: 'gameEffect'; payload: TGameEffect }
  | { type: 'gameSnapshot'; payload: TGameSnapshot }
  | { type: 'eventLog'; payload: TEventLog }
  | { type: 'choiceRejected'; payload: TChoiceRejected };

/** Zod validators for each outbound envelope variant. */
interface InGameSeatOutboundValidators<
  TPlayerChoice,
  TGameEffect,
  TGameSnapshot,
  TEventLog,
  TChoiceRejected,
> {
  playerChoice: z.ZodSchema<TPlayerChoice>;
  gameEffect: z.ZodSchema<TGameEffect>;
  gameSnapshot: z.ZodSchema<TGameSnapshot>;
  eventLog: z.ZodSchema<TEventLog>;
  choiceRejected: z.ZodSchema<TChoiceRejected>;
}

export type {
  InGameSeatOutboundMessage,
  InGameSeatOutboundType,
  InGameSeatOutboundValidators,
};
