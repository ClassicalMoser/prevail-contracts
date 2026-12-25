import type {
  CreatedPostRoute,
  EmptyObject,
  JoinRoomBody,
  JoinedRoom,
  RoomParams,
} from '@domain';
import {
  emptyObjectSchema,
  joinRoomBodySchema,
  joinedRoomSchema,
  roomParamsSchema,
} from '@domain';

/**
 * Joins a room with one of the caller's armies, which starts the game.
 *
 * Returns the game's id and the caller's side; the game is then played over
 * the seat WebSocket for that side. A room that is unknown, already joined,
 * or whose creator has gone is 404. The creator joining their own room is 409,
 * as is a room whose creator is away for the moment.
 */
const joinRoomContract: CreatedPostRoute<
  RoomParams,
  EmptyObject,
  JoinRoomBody,
  JoinedRoom
> = {
  path: '/rooms/id/:roomId/join',
  auth: {
    authRequired: true,
    permissionsRequired: ['game:play'],
  },
  method: 'POST',
  successStatus: 201,
  validators: {
    params: roomParamsSchema,
    query: emptyObjectSchema,
    body: joinRoomBodySchema,
    data: joinedRoomSchema,
  },
};

export { joinRoomContract };
