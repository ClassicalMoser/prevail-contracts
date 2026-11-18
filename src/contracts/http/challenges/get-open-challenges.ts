import type { Challenge, EmptyObject, GetRoute } from '@domain';
import { challengeSchema, emptyObjectSchema } from '@domain';
import { z } from 'zod';

/**
 * SKETCH (see PVP-SKETCH.md): the lobby — open challenges by other players,
 * any of which the caller may accept.
 *
 * Direct challenges are never listed here, and neither are the caller's own.
 * No filtering or paging yet.
 */
const getOpenChallengesContract: GetRoute<
  EmptyObject,
  EmptyObject,
  Challenge[]
> = {
  path: '/challenges/open',
  auth: {
    authRequired: true,
    permissionsRequired: ['game:play'],
  },
  method: 'GET',
  validators: {
    params: emptyObjectSchema,
    query: emptyObjectSchema,
    data: z.array(challengeSchema),
  },
};

export { getOpenChallengesContract };
