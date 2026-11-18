import type {
  EmptyObject,
  GameWsParams,
  GetRoute,
  SeatProjectedGame,
} from '@domain';
import {
  emptyObjectSchema,
  gameWsParamsSchema,
  seatProjectedGameSchema,
} from '@domain';

/**
 * SKETCH (see PVP-SKETCH.md): the whole game in the caller's seat's view —
 * the same record a seat socket sends as `gameRecord`.
 *
 * For correspondence games, where there is no socket. The view is the seat
 * the caller holds, so a player cannot ask for the other side's.
 * A caller with no seat in the game is 403; unknown game is 404.
 */
const getSeatGameRecordContract: GetRoute<
  GameWsParams,
  EmptyObject,
  SeatProjectedGame
> = {
  path: '/games/id/:gameId/record',
  auth: {
    authRequired: true,
    permissionsRequired: ['game:play'],
  },
  method: 'GET',
  validators: {
    params: gameWsParamsSchema,
    query: emptyObjectSchema,
    data: seatProjectedGameSchema,
  },
};

export { getSeatGameRecordContract };
