import type { PlayerSide } from '@classicalmoser/prevail-rules/domain';
import { playerSideSchema } from '@classicalmoser/prevail-rules/domain';
import type { AssertExact } from '@domain/utils';
import { uuidSchema } from './uuid';
import { z } from 'zod';

/**
 * A player's seat in a room, as the server assigned it: told to the creator
 * on opening the room and to the other player on joining it.
 */
interface JoinedRoom extends Record<string, unknown> {
  /** The room's id, which is the game's id; use the seat WebSocket for `side`. */
  gameId: string;
  /** The side the server gave this player; the other player has the other. */
  side: PlayerSide;
}

const joinedRoomSchemaObject = z
  .object({ gameId: uuidSchema, side: playerSideSchema })
  .strict();

type JoinedRoomSchema = z.infer<typeof joinedRoomSchemaObject>;

const _assertExactJoinedRoom: AssertExact<JoinedRoom, JoinedRoomSchema> = true;

const joinedRoomSchema: z.ZodType<JoinedRoom> = joinedRoomSchemaObject;

export type { JoinedRoom };
export { joinedRoomSchema };
