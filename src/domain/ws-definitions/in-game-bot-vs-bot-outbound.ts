import type { z } from 'zod';

/** Discriminated outbound message types for a bot-vs-bot game WebSocket. */
type InGameBotVsBotOutboundType =
  | 'playerChoice'
  | 'gameEffect'
  | 'gameSnapshot'
  | 'eventLog'
  | 'stepRejected';

/**
 * Outbound envelope for the client watching a bot-vs-bot game.
 *
 * Nothing is projected: both seats are bots, so the watcher sees the
 * authoritative game.
 *
 * Mid-stream: `playerChoice` / `gameEffect` for local fold, as a seat gets them.
 * Current state / on `requestGameSnapshot`: authoritative `gameSnapshot`,
 * then `eventLog`: every event so far, oldest first.
 * Together they restore the board and the log after a reload.
 * `stepRejected`: the step played nothing, because the game is over or the
 * bot had no legal choice. The board is unchanged.
 */
type InGameBotVsBotOutboundMessage<
  TPlayerChoice,
  TGameEffect,
  TGameSnapshot,
  TEventLog,
  TStepRejected,
> =
  | { type: 'playerChoice'; payload: TPlayerChoice }
  | { type: 'gameEffect'; payload: TGameEffect }
  | { type: 'gameSnapshot'; payload: TGameSnapshot }
  | { type: 'eventLog'; payload: TEventLog }
  | { type: 'stepRejected'; payload: TStepRejected };

/** Zod validators for each outbound envelope variant. */
interface InGameBotVsBotOutboundValidators<
  TPlayerChoice,
  TGameEffect,
  TGameSnapshot,
  TEventLog,
  TStepRejected,
> {
  playerChoice: z.ZodSchema<TPlayerChoice>;
  gameEffect: z.ZodSchema<TGameEffect>;
  gameSnapshot: z.ZodSchema<TGameSnapshot>;
  eventLog: z.ZodSchema<TEventLog>;
  stepRejected: z.ZodSchema<TStepRejected>;
}

export type {
  InGameBotVsBotOutboundMessage,
  InGameBotVsBotOutboundType,
  InGameBotVsBotOutboundValidators,
};
