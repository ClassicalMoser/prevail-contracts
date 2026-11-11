import type {
  FailValidationResult,
  GameEffectEvent,
  WhiteSeenGameState,
  PlayerChoiceEvent,
  ProjectedPlayerChoiceEvent,
} from '@classicalmoser/prevail-rules/domain';
import {
  failValidationResultSchema,
  gameEffectEventSchema,
  playerChoiceEventSchema,
  projectedPlayerChoiceEventSchema,
  whiteSeenGameStateSchema,
} from '@classicalmoser/prevail-rules/domain';
import type { GameWsParams, InGameSeatContract } from '@domain';
import { emptyObjectSchema, gameWsParamsSchema } from '@domain';

/**
 * White-seat in-game WebSocket.
 * Inbound: playerChoice, requestGameSnapshot.
 * Outbound: projected events + current game snapshots + rejections.
 */
const whiteInGameWsContract: InGameSeatContract<
  'white',
  GameWsParams,
  PlayerChoiceEvent,
  ProjectedPlayerChoiceEvent,
  GameEffectEvent,
  WhiteSeenGameState,
  FailValidationResult
> = {
  path: '/ws/games/id/:gameId/white',
  side: 'white',
  auth: {
    authRequired: true,
    permissionsRequired: ['game:play'],
  },
  validators: {
    params: gameWsParamsSchema,
    inbound: {
      playerChoice: playerChoiceEventSchema,
      requestGameSnapshot: emptyObjectSchema,
    },
    outbound: {
      playerChoice: projectedPlayerChoiceEventSchema,
      gameEffect: gameEffectEventSchema,
      gameSnapshot: whiteSeenGameStateSchema,
      choiceRejected: failValidationResultSchema,
    },
  },
};

export { whiteInGameWsContract };
