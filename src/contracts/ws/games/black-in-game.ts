import type {
  FailValidationResult,
  GameEffectEvent,
  BlackSeenGameState,
  BlackSeenProjectedGame,
  PlayerChoiceEvent,
  ProjectedPlayerChoiceEvent,
} from '@classicalmoser/prevail-rules/domain';
import {
  blackSeenGameStateSchema,
  blackSeenProjectedGameSchema,
  failValidationResultSchema,
  gameEffectEventSchema,
  playerChoiceEventSchema,
  projectedPlayerChoiceEventSchema,
} from '@classicalmoser/prevail-rules/domain';
import type { GameWsParams, InGameSeatContract } from '@domain';
import {
  emptyObjectSchema,
  gameWsParamsSchema,
  opponentConnectionSchema,
} from '@domain';

/**
 * Black-seat in-game WebSocket.
 * Inbound: playerChoice, requestGameSnapshot, requestGameRecord.
 * Outbound: projected events + current game snapshots + the game record in the seat's view + rejections.
 */
const blackInGameWsContract: InGameSeatContract<
  'black',
  GameWsParams,
  PlayerChoiceEvent,
  ProjectedPlayerChoiceEvent,
  GameEffectEvent,
  BlackSeenGameState,
  BlackSeenProjectedGame,
  FailValidationResult
> = {
  path: '/ws/games/id/:gameId/black',
  side: 'black',
  auth: {
    authRequired: true,
    permissionsRequired: ['game:play'],
  },
  validators: {
    params: gameWsParamsSchema,
    inbound: {
      playerChoice: playerChoiceEventSchema,
      requestGameSnapshot: emptyObjectSchema,
      requestGameRecord: emptyObjectSchema,
    },
    outbound: {
      playerChoice: projectedPlayerChoiceEventSchema,
      gameEffect: gameEffectEventSchema,
      gameSnapshot: blackSeenGameStateSchema,
      gameRecord: blackSeenProjectedGameSchema,
      choiceRejected: failValidationResultSchema,
      // SKETCH (see PVP-SKETCH.md): live PvP only.
      opponentConnection: opponentConnectionSchema,
    },
  },
};

export { blackInGameWsContract };
