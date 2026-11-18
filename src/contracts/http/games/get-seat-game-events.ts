import type { ProjectedEvent } from '@classicalmoser/prevail-rules/domain';
import { projectedEventSchema } from '@classicalmoser/prevail-rules/domain';
import type { GameEventsQuery, GameWsParams, GetRoute } from '@domain';
import { gameEventsQuerySchema, gameWsParamsSchema } from '@domain';
import { z } from 'zod';

/**
 * SKETCH (see PVP-SKETCH.md): the events a correspondence seat has not seen,
 * in its view, oldest first.
 *
 * `after` is how many events the client already holds; the reply is every
 * event from that position on. Applying them in order to the client's
 * current state brings it up to date, as live events do on a socket.
 * An `after` beyond the end of the stream is refused (status not settled).
 */
const getSeatGameEventsContract: GetRoute<
  GameWsParams,
  GameEventsQuery,
  ProjectedEvent[]
> = {
  path: '/games/id/:gameId/events',
  auth: {
    authRequired: true,
    permissionsRequired: ['game:play'],
  },
  method: 'GET',
  validators: {
    params: gameWsParamsSchema,
    query: gameEventsQuerySchema,
    data: z.array(projectedEventSchema),
  },
};

export { getSeatGameEventsContract };
