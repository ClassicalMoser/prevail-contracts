import type { AssertExact } from '@domain/utils';
import type { PlayableGameMode } from './playable-game-mode';
import { playableGameModeSchema } from './playable-game-mode';
import { uuidSchema } from './uuid';
import { z } from 'zod';

/**
 * A room waiting for its second player, as the list of open rooms shows it.
 *
 * No army is shown: the creator's army lists their hand. No player is named
 * either: there is no player profile contract to give a name. No side is
 * shown: the server assigns the sides, and a player cannot pick one by
 * picking a room.
 */
interface Room extends Record<string, unknown> {
  /** The room's id, used to join it. It becomes the game's id once joined. */
  id: string;
  /** Rules game mode — mini or standard. */
  gameMode: PlayableGameMode;
}

const roomSchemaObject = z
  .object({
    id: uuidSchema,
    gameMode: playableGameModeSchema,
  })
  .strict();

type RoomSchema = z.infer<typeof roomSchemaObject>;

const _assertExactRoom: AssertExact<Room, RoomSchema> = true;

const roomSchema: z.ZodType<Room> = roomSchemaObject;

export type { Room };
export { roomSchema };
