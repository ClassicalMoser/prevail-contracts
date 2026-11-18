import type {
  FailValidationResult,
  GameEffectEvent,
  WhiteSeenGameState,
  PlayerChoiceEvent,
  ProjectedEvent,
  ProjectedPlayerChoiceEvent,
} from '@classicalmoser/prevail-rules/domain';
import {
  failValidationResultSchema,
  gameEffectEventSchema,
  playerChoiceEventSchema,
  projectedEventSchema,
  projectedPlayerChoiceEventSchema,
  whiteSeenGameStateSchema,
} from '@classicalmoser/prevail-rules/domain';
import type { GameWsParams, InGameSeatContract } from '@domain';
import { emptyObjectSchema, gameWsParamsSchema } from '@domain';
import { z } from 'zod';

/**
 * White-seat in-game WebSocket.
 * Inbound: playerChoice, requestGameSnapshot.
 * Outbound: projected events + current game snapshots + the projected event log + rejections.
 */
const whiteInGameWsContract: InGameSeatContract<
  'white',
  GameWsParams,
  PlayerChoiceEvent,
  ProjectedPlayerChoiceEvent,
  GameEffectEvent,
  WhiteSeenGameState,
  readonly ProjectedEvent[],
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
      eventLog: z.array(projectedEventSchema).readonly(),
      choiceRejected: failValidationResultSchema,
    },
  },
};

export { whiteInGameWsContract };
