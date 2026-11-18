import type {
  AcceptChallengeBody,
  ChallengeParams,
  CreatedPostRoute,
  EmptyObject,
} from '@domain';
import {
  acceptChallengeBodySchema,
  challengeParamsSchema,
  emptyObjectSchema,
  uuidSchema,
} from '@domain';

/**
 * SKETCH (see PVP-SKETCH.md): take a challenge with one of the caller's
 * armies, which makes the game.
 *
 * Returns the new game's id. A live game is then played over the seat socket
 * for the caller's side; a correspondence game over the game routes.
 * A direct challenge may be accepted only by the player it names; an open
 * one by anyone but its challenger. Unknown, withdrawn or already-taken
 * challenge is 404 (status not settled; 409 for already taken is an option).
 */
const acceptChallengeContract: CreatedPostRoute<
  ChallengeParams,
  EmptyObject,
  AcceptChallengeBody,
  string
> = {
  path: '/challenges/id/:challengeId/accept',
  auth: {
    authRequired: true,
    permissionsRequired: ['game:play'],
  },
  method: 'POST',
  successStatus: 201,
  validators: {
    params: challengeParamsSchema,
    query: emptyObjectSchema,
    body: acceptChallengeBodySchema,
    data: uuidSchema,
  },
};

export { acceptChallengeContract };
