import type {
  Challenge,
  CreateChallengeBody,
  CreatedPostRoute,
  EmptyObject,
} from '@domain';
import {
  challengeSchema,
  createChallengeBodySchema,
  emptyObjectSchema,
} from '@domain';

/**
 * SKETCH (see PVP-SKETCH.md): challenge another player, or post an open
 * challenge to the lobby.
 *
 * Returns the pending challenge. No game exists until it is accepted.
 * The army must be one of the caller's own; that check stays in the use case.
 * Challenging yourself is refused (status not settled).
 */
const createChallengeContract: CreatedPostRoute<
  EmptyObject,
  EmptyObject,
  CreateChallengeBody,
  Challenge
> = {
  path: '/challenges',
  auth: {
    authRequired: true,
    permissionsRequired: ['game:play'],
  },
  method: 'POST',
  successStatus: 201,
  validators: {
    params: emptyObjectSchema,
    query: emptyObjectSchema,
    body: createChallengeBodySchema,
    data: challengeSchema,
  },
};

export { createChallengeContract };
