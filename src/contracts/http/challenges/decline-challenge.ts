import type { ChallengeParams, EmptyObject, PostRoute } from '@domain';
import { challengeParamsSchema, emptyObjectSchema } from '@domain';

/**
 * SKETCH (see PVP-SKETCH.md): the challenged player turns a direct challenge
 * down. The challenge is gone afterwards.
 *
 * Only the player a direct challenge names may decline it. An open challenge
 * is not declined; it stays in the lobby until taken or withdrawn.
 */
const declineChallengeContract: PostRoute<
  ChallengeParams,
  EmptyObject,
  EmptyObject,
  EmptyObject
> = {
  path: '/challenges/id/:challengeId/decline',
  auth: {
    authRequired: true,
    permissionsRequired: ['game:play'],
  },
  method: 'POST',
  successStatus: 200,
  validators: {
    params: challengeParamsSchema,
    query: emptyObjectSchema,
    body: emptyObjectSchema,
    data: emptyObjectSchema,
  },
};

export { declineChallengeContract };
