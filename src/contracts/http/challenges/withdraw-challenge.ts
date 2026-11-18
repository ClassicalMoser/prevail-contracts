import type { ChallengeParams, DeleteRoute, EmptyObject } from '@domain';
import { challengeParamsSchema, emptyObjectSchema } from '@domain';

/**
 * SKETCH (see PVP-SKETCH.md): the challenger takes back a challenge nobody
 * has accepted yet.
 *
 * Only the challenger may withdraw. Success is 204 with no body.
 */
const withdrawChallengeContract: DeleteRoute<ChallengeParams, EmptyObject> = {
  path: '/challenges/id/:challengeId',
  auth: {
    authRequired: true,
    permissionsRequired: ['game:play'],
  },
  method: 'DELETE',
  validators: {
    params: challengeParamsSchema,
    query: emptyObjectSchema,
  },
};

export { withdrawChallengeContract };
