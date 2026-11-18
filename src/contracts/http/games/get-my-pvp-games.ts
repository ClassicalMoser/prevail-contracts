import type { EmptyObject, GetRoute, PvpGameSummary } from '@domain';
import { emptyObjectSchema, pvpGameSummarySchema } from '@domain';
import { z } from 'zod';

/**
 * SKETCH (see PVP-SKETCH.md): the caller's player-vs-player games, in play
 * and finished, with whose turn it is in each.
 *
 * Bot games are not listed (not settled). No filtering or paging yet.
 * `toMove` is the your-turn signal: a correspondence client can poll this
 * route rather than every game.
 */
const getMyPvpGamesContract: GetRoute<
  EmptyObject,
  EmptyObject,
  PvpGameSummary[]
> = {
  path: '/games/mine',
  auth: {
    authRequired: true,
    permissionsRequired: ['game:play'],
  },
  method: 'GET',
  validators: {
    params: emptyObjectSchema,
    query: emptyObjectSchema,
    data: z.array(pvpGameSummarySchema),
  },
};

export { getMyPvpGamesContract };
