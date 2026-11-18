import type {
  AuthoritativeGameState,
  Event,
  FailValidationResult,
  GameEffectEvent,
  PlayerChoiceEvent,
} from '@classicalmoser/prevail-rules/domain';
import {
  authoritativeGameStateSchema,
  eventSchema,
  failValidationResultSchema,
  gameEffectEventSchema,
  playerChoiceEventSchema,
} from '@classicalmoser/prevail-rules/domain';
import type { GameWsParams, InGameBotVsBotContract } from '@domain';
import { emptyObjectSchema, gameWsParamsSchema } from '@domain';
import { z } from 'zod';

/**
 * Bot-vs-bot in-game WebSocket.
 * Only the caller who created the game may connect.
 * Inbound: step, requestGameSnapshot.
 * Outbound: authoritative events + current game state + the event log + step rejections.
 */
const botVsBotInGameWsContract: InGameBotVsBotContract<
  GameWsParams,
  PlayerChoiceEvent,
  GameEffectEvent,
  AuthoritativeGameState,
  readonly Event[],
  FailValidationResult
> = {
  path: '/ws/games/id/:gameId/bot-vs-bot',
  auth: {
    authRequired: true,
    permissionsRequired: ['game:play'],
  },
  validators: {
    params: gameWsParamsSchema,
    inbound: {
      step: emptyObjectSchema,
      requestGameSnapshot: emptyObjectSchema,
    },
    outbound: {
      playerChoice: playerChoiceEventSchema,
      gameEffect: gameEffectEventSchema,
      gameSnapshot: authoritativeGameStateSchema,
      eventLog: z.array(eventSchema).readonly(),
      stepRejected: failValidationResultSchema,
    },
  },
};

export { botVsBotInGameWsContract };
