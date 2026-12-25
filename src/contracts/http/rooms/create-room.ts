import type {
  CreateRoomBody,
  CreatedPostRoute,
  EmptyObject,
  JoinedRoom,
} from '@domain';
import {
  createRoomBodySchema,
  emptyObjectSchema,
  joinedRoomSchema,
} from '@domain';

/**
 * Opens a room: a live game for the authenticated player that waits for a
 * second player to join.
 *
 * Returns the room's id, which is the game's id once the room is joined, and
 * the side the server assigned the creator; whoever joins gets the other. The
 * creator connects to the seat WebSocket for that side straight away and
 * receives nothing until the game starts; the first message is then the game
 * record, as for any seat. The room is open only while that socket is
 * connected: it is not listed, and cannot be joined, while the creator is away.
 */
const createRoomContract: CreatedPostRoute<
  EmptyObject,
  EmptyObject,
  CreateRoomBody,
  JoinedRoom
> = {
  path: '/rooms',
  auth: {
    authRequired: true,
    permissionsRequired: ['game:play'],
  },
  method: 'POST',
  successStatus: 201,
  validators: {
    params: emptyObjectSchema,
    query: emptyObjectSchema,
    body: createRoomBodySchema,
    data: joinedRoomSchema,
  },
};

export { createRoomContract };
