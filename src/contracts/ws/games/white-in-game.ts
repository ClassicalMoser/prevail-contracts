import type {
  FailValidationResult,
  GameEffectEvent,
  WhiteSeenGameState,
  WhiteSeenProjectedGame,
  PlayerChoiceEvent,
  ProjectedPlayerChoiceEvent,
} from '@classicalmoser/prevail-rules/domain';
import {
  failValidationResultSchema,
  gameEffectEventSchema,
  playerChoiceEventSchema,
  projectedPlayerChoiceEventSchema,
  whiteSeenGameStateSchema,
  whiteSeenProjectedGameSchema,
} from '@classicalmoser/prevail-rules/domain';
import type { GameWsParams, InGameSeatContract } from '@domain';
import {
  emptyObjectSchema,
  gameWsParamsSchema,
  opponentConnectionSchema,
} from '@domain';

/**
 * White-seat in-game WebSocket.
 * Inbound: playerChoice, requestGameSnapshot, requestGameRecord.
 * Outbound: projected events + current game snapshots + the game record in the seat's view + rejections.
 */
const whiteInGameWsContract: InGameSeatContract<
  'white',
  GameWsParams,
  PlayerChoiceEvent,
  ProjectedPlayerChoiceEvent,
  GameEffectEvent,
  WhiteSeenGameState,
  WhiteSeenProjectedGame,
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
      requestGameRecord: emptyObjectSchema,
    },
    outbound: {
      playerChoice: projectedPlayerChoiceEventSchema,
      gameEffect: gameEffectEventSchema,
      gameSnapshot: whiteSeenGameStateSchema,
      gameRecord: whiteSeenProjectedGameSchema,
      choiceRejected: failValidationResultSchema,
      // SKETCH (see PVP-SKETCH.md): live PvP only.
      opponentConnection: opponentConnectionSchema,
    },
  },
};

export { whiteInGameWsContract };
