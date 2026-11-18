import type { PlayerChoiceEvent } from '@classicalmoser/prevail-rules/domain';
import { playerChoiceEventSchema } from '@classicalmoser/prevail-rules/domain';
import type {
  EmptyObject,
  GameWsParams,
  PostRoute,
  SeatProjectedGame,
} from '@domain';
import {
  emptyObjectSchema,
  gameWsParamsSchema,
  seatProjectedGameSchema,
} from '@domain';

/**
 * SKETCH (see PVP-SKETCH.md): play a choice in a correspondence game.
 *
 * The choice must be the caller's seat's, and the one the game owes; rules
 * validation decides, as it does for a choice sent over a socket.
 * Returns the caller's updated record (lighter replies are an open question).
 * A refused choice is 422 with the rules' reason. A live game is refused
 * here: its choices go over the seat socket (status not settled).
 */
const submitPvpChoiceContract: PostRoute<
  GameWsParams,
  EmptyObject,
  PlayerChoiceEvent,
  SeatProjectedGame
> = {
  path: '/games/id/:gameId/choices',
  auth: {
    authRequired: true,
    permissionsRequired: ['game:play'],
  },
  method: 'POST',
  successStatus: 200,
  validators: {
    params: gameWsParamsSchema,
    query: emptyObjectSchema,
    body: playerChoiceEventSchema,
    data: seatProjectedGameSchema,
  },
};

export { submitPvpChoiceContract };
