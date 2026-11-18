import type {
  FailValidationResult,
  GameEffectEvent,
  BlackSeenGameState,
  PlayerChoiceEvent,
  ProjectedEvent,
  ProjectedPlayerChoiceEvent,
} from '@classicalmoser/prevail-rules/domain';
import {
  blackSeenGameStateSchema,
  failValidationResultSchema,
  gameEffectEventSchema,
  playerChoiceEventSchema,
  projectedEventSchema,
  projectedPlayerChoiceEventSchema,
} from '@classicalmoser/prevail-rules/domain';
import type { GameWsParams, InGameSeatContract } from '@domain';
import { emptyObjectSchema, gameWsParamsSchema } from '@domain';
import { z } from 'zod';

/**
 * Black-seat in-game WebSocket.
 * Inbound: playerChoice, requestGameSnapshot.
 * Outbound: projected events + current game snapshots + the projected event log + rejections.
 */
const blackInGameWsContract: InGameSeatContract<
  'black',
  GameWsParams,
  PlayerChoiceEvent,
  ProjectedPlayerChoiceEvent,
  GameEffectEvent,
  BlackSeenGameState,
  readonly ProjectedEvent[],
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
    },
    outbound: {
      playerChoice: projectedPlayerChoiceEventSchema,
      gameEffect: gameEffectEventSchema,
      gameSnapshot: blackSeenGameStateSchema,
      eventLog: z.array(projectedEventSchema).readonly(),
      choiceRejected: failValidationResultSchema,
    },
  },
};

export { blackInGameWsContract };
