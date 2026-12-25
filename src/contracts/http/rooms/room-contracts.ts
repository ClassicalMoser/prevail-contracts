import type { Route } from '@domain';
import { createRoomContract } from './create-room';
import { getOpenRoomsContract } from './get-open-rooms';
import { joinRoomContract } from './join-room';

/** Every room route: open a room, list the open ones, join one. */
const roomContracts: readonly Route[] = [
  createRoomContract,
  getOpenRoomsContract,
  joinRoomContract,
] as const;

export { roomContracts };
