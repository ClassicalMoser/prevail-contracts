import type { Game } from '@classicalmoser/prevail-rules/domain';
import { gameSchema } from '@classicalmoser/prevail-rules/domain';
import type { EmptyObject, GameWsParams, GetRoute } from '@domain';
import { emptyObjectSchema, gameWsParamsSchema } from '@domain';

/**
 * Returns a finished game whole, for replay: both armies, every event in
 * order, and the final state, with every card in view.
 * Replaying the events from `createInitialGameState` with the game's armies
 * and mode rebuilds every state the game passed through.
 * A game still in play is not served: its hands are still secret.
 * Unknown game is 404.
 */
const getGameReplayContract: GetRoute<GameWsParams, EmptyObject, Game> = {
  path: '/games/id/:gameId/replay',
  auth: {
    authRequired: true,
    permissionsRequired: ['game:play'],
  },
  method: 'GET',
  validators: {
    params: gameWsParamsSchema,
    query: emptyObjectSchema,
    data: gameSchema,
  },
};

export { getGameReplayContract };
