import type { EmptyObject, GameWsParams, PostRoute } from '@domain';
import { emptyObjectSchema, gameWsParamsSchema } from '@domain';

/**
 * SKETCH (see PVP-SKETCH.md): concede a game, live or correspondence. The
 * other player wins.
 *
 * In a live game the opponent learns of it on their socket, as the effect
 * that ends the game. Rules has no resignation event yet, so how the game's
 * stream records it is open. A finished game is refused (409 assumed).
 */
const resignPvpGameContract: PostRoute<
  GameWsParams,
  EmptyObject,
  EmptyObject,
  EmptyObject
> = {
  path: '/games/id/:gameId/resign',
  auth: {
    authRequired: true,
    permissionsRequired: ['game:play'],
  },
  method: 'POST',
  successStatus: 200,
  validators: {
    params: gameWsParamsSchema,
    query: emptyObjectSchema,
    body: emptyObjectSchema,
    data: emptyObjectSchema,
  },
};

export { resignPvpGameContract };
