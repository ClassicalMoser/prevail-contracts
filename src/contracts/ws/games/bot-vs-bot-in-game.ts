import type {
  AuthoritativeGameState,
  AuthoritativeProjectedGame,
  FailValidationResult,
  GameEffectEvent,
  PlayerChoiceEvent,
} from '@classicalmoser/prevail-rules/domain';
import {
  authoritativeGameStateSchema,
  authoritativeProjectedGameSchema,
  failValidationResultSchema,
  gameEffectEventSchema,
  playerChoiceEventSchema,
} from '@classicalmoser/prevail-rules/domain';
import type { GameWsParams, InGameBotVsBotContract } from '@domain';
import { emptyObjectSchema, gameWsParamsSchema } from '@domain';

/**
 * Bot-vs-bot in-game WebSocket.
 * Only the caller who created the game may connect.
 * Inbound: step, requestGameSnapshot, requestGameRecord.
 * Outbound: authoritative events + current game state + the game record + step rejections.
 */
const botVsBotInGameWsContract: InGameBotVsBotContract<
  GameWsParams,
  PlayerChoiceEvent,
  GameEffectEvent,
  AuthoritativeGameState,
  AuthoritativeProjectedGame,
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
      requestGameRecord: emptyObjectSchema,
    },
    outbound: {
      playerChoice: playerChoiceEventSchema,
      gameEffect: gameEffectEventSchema,
      gameSnapshot: authoritativeGameStateSchema,
      gameRecord: authoritativeProjectedGameSchema,
      stepRejected: failValidationResultSchema,
    },
  },
};

export { botVsBotInGameWsContract };
