import type {
  AuthoritativeGameState,
  FailValidationResult,
  GameEffectEvent,
  PlayerChoiceEvent,
} from '@classicalmoser/prevail-rules/domain';
import {
  authoritativeGameStateSchema,
  failValidationResultSchema,
  gameEffectEventSchema,
  playerChoiceEventSchema,
} from '@classicalmoser/prevail-rules/domain';
import type { GameWsParams, InGameBotVsBotContract } from '@domain';
import { emptyObjectSchema, gameWsParamsSchema } from '@domain';

/**
 * Bot-vs-bot in-game WebSocket.
 * Only the caller who created the game may connect.
 * Inbound: step, requestGameSnapshot.
 * Outbound: authoritative events + current game state + step rejections.
 */
const botVsBotInGameWsContract: InGameBotVsBotContract<
  GameWsParams,
  PlayerChoiceEvent,
  GameEffectEvent,
  AuthoritativeGameState,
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
      stepRejected: failValidationResultSchema,
    },
  },
};

export { botVsBotInGameWsContract };
