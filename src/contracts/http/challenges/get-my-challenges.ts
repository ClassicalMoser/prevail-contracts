import type { Challenge, EmptyObject, GetRoute } from '@domain';
import { challengeSchema, emptyObjectSchema } from '@domain';
import { z } from 'zod';

/**
 * SKETCH (see PVP-SKETCH.md): the caller's pending challenges, both ways.
 *
 * Outgoing: challenges the caller made, open or direct (`challengerId` is
 * the caller). Incoming: direct challenges to the caller (`opponentId` is
 * the caller). The client tells them apart by those two fields.
 */
const getMyChallengesContract: GetRoute<EmptyObject, EmptyObject, Challenge[]> =
  {
    path: '/challenges/mine',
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

export { getMyChallengesContract };
