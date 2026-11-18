import type { z } from 'zod';

/** Discriminated outbound message types for a bot-vs-bot game WebSocket. */
type InGameBotVsBotOutboundType =
  | 'playerChoice'
  | 'gameEffect'
  | 'gameSnapshot'
  | 'gameRecord'
  | 'stepRejected';

/**
 * Outbound envelope for the client watching a bot-vs-bot game.
 *
 * Nothing is projected: both seats are bots, so the watcher sees the
 * authoritative game.
 *
 * Mid-stream: `playerChoice` / `gameEffect` for local fold, as a seat gets them.
 * On `requestGameSnapshot`: authoritative `gameSnapshot`, the current state.
 * On connect and on `requestGameRecord`: `gameRecord`, the whole game with
 * every card in view (opening state, every event so far, current state).
 * `stepRejected`: the step played nothing, because the game is over or the
 * bot had no legal choice. The board is unchanged.
 */
type InGameBotVsBotOutboundMessage<
  TPlayerChoice,
  TGameEffect,
  TGameSnapshot,
  TGameRecord,
  TStepRejected,
> =
  | { type: 'playerChoice'; payload: TPlayerChoice }
  | { type: 'gameEffect'; payload: TGameEffect }
  | { type: 'gameSnapshot'; payload: TGameSnapshot }
  | { type: 'gameRecord'; payload: TGameRecord }
  | { type: 'stepRejected'; payload: TStepRejected };

/** Zod validators for each outbound envelope variant. */
interface InGameBotVsBotOutboundValidators<
  TPlayerChoice,
  TGameEffect,
  TGameSnapshot,
  TGameRecord,
  TStepRejected,
> {
  playerChoice: z.ZodSchema<TPlayerChoice>;
  gameEffect: z.ZodSchema<TGameEffect>;
  gameSnapshot: z.ZodSchema<TGameSnapshot>;
  gameRecord: z.ZodSchema<TGameRecord>;
  stepRejected: z.ZodSchema<TStepRejected>;
}

export type {
  InGameBotVsBotOutboundMessage,
  InGameBotVsBotOutboundType,
  InGameBotVsBotOutboundValidators,
};
