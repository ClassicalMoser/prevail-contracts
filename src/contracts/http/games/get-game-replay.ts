import type { Game } from '@classicalmoser/prevail-rules/domain';
import { gameSchema } from '@classicalmoser/prevail-rules/domain';
import type { EmptyObject, GameWsParams, GetRoute } from '@domain';
import { emptyObjectSchema, gameWsParamsSchema } from '@domain';

/**
 * Returns a finished game whole, for replay: both armies, every event in
 * order, and the final state, with every card in view.
 * Replaying the events from `createInitialGameState` with the game's armies
 * and mode rebuilds every state the game passed through.
 * Any finished game is served to anyone with game:play: played games are
 * public, and hold nothing personal.
 * A game still in play is 409 ("The game is not over"): its hands are still
 * secret. A game is over once `gameState.winner` is set.
 * Unknown game is 404. Games live in server memory only, and are dropped
 * 10 minutes after their last socket closes with no activity, so a finished
 * game is replayable until then and 404 after.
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
