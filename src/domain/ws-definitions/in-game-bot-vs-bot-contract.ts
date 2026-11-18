import type { RouteAuth } from '@domain/auth';
import type { z } from 'zod';
import type {
  InGameBotVsBotInboundMessage,
  InGameBotVsBotInboundValidators,
} from './in-game-bot-vs-bot-inbound';
import type {
  InGameBotVsBotOutboundMessage,
  InGameBotVsBotOutboundValidators,
} from './in-game-bot-vs-bot-outbound';

/**
 * Runtime validators for a bot-vs-bot game WebSocket connection.
 *
 * Inbound: `step`, `requestGameSnapshot` and `requestGameRecord`.
 * Outbound: `playerChoice` / `gameEffect`, `gameSnapshot`, `gameRecord`, `stepRejected`.
 */
interface InGameBotVsBotContractValidators<
  TParams extends Record<string, unknown>,
  TPlayerChoice,
  TGameEffect,
  TGameSnapshot,
  TGameRecord,
  TStepRejected,
> {
  /** Validates connection path parameters. */
  params: z.ZodSchema<TParams>;
  /** Inbound payload validators (used by server receive paths). */
  inbound: InGameBotVsBotInboundValidators;
  /** Outbound payload validators (used by clients and server send paths). */
  outbound: InGameBotVsBotOutboundValidators<
    TPlayerChoice,
    TGameEffect,
    TGameSnapshot,
    TGameRecord,
    TStepRejected
  >;
}

/**
 * Contract for watching a bot-vs-bot game over a WebSocket.
 *
 * The same stream a seat gets, without a seat: the watcher drives play with
 * `step` instead of submitting choices, and sees the authoritative game.
 */
interface InGameBotVsBotContract<
  TParams extends Record<string, unknown>,
  TPlayerChoice,
  TGameEffect,
  TGameSnapshot,
  TGameRecord,
  TStepRejected,
> {
  /** Connection path, e.g. `/ws/games/id/:gameId/bot-vs-bot`. */
  path: string;
  /** Authentication and authorization requirements. */
  auth: RouteAuth;
  validators: InGameBotVsBotContractValidators<
    TParams,
    TPlayerChoice,
    TGameEffect,
    TGameSnapshot,
    TGameRecord,
    TStepRejected
  >;
}

/** Convenience alias for inbound messages of a bot-vs-bot contract. */
type InGameBotVsBotInboundOf<C> =
  C extends InGameBotVsBotContract<
    Record<string, unknown>,
    unknown,
    unknown,
    unknown,
    unknown,
    unknown
  >
    ? InGameBotVsBotInboundMessage
    : never;

/** Convenience alias for outbound messages of a bot-vs-bot contract. */
type InGameBotVsBotOutboundOf<C> =
  C extends InGameBotVsBotContract<
    Record<string, unknown>,
    infer TPlayerChoice,
    infer TGameEffect,
    infer TGameSnapshot,
    infer TGameRecord,
    infer TStepRejected
  >
    ? InGameBotVsBotOutboundMessage<
        TPlayerChoice,
        TGameEffect,
        TGameSnapshot,
        TGameRecord,
        TStepRejected
      >
    : never;

export type {
  InGameBotVsBotContract,
  InGameBotVsBotContractValidators,
  InGameBotVsBotInboundOf,
  InGameBotVsBotOutboundOf,
};
