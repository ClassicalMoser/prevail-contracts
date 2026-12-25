import type { AssertExact } from '@domain/utils';
import type { PlayableGameMode } from './playable-game-mode';
import { playableGameModeSchema } from './playable-game-mode';
import { uuidSchema } from './uuid';
import { z } from 'zod';

/**
 * Body for opening a room: a live game that waits for a second player.
 *
 * The creator names their own army only. Whoever joins names theirs then,
 * and neither is shown to the other: an army lists its hand. Nobody names a
 * side: the server assigns the sides.
 */
interface CreateRoomBody extends Record<string, unknown> {
  /** Rules game mode — mini or standard. */
  gameMode: PlayableGameMode;
  /** One of the creator's own armies. */
  armyId: string;
}

const createRoomBodySchemaObject = z
  .object({
    gameMode: playableGameModeSchema,
    armyId: uuidSchema,
  })
  .strict();

type CreateRoomBodySchema = z.infer<typeof createRoomBodySchemaObject>;

const _assertExactCreateRoomBody: AssertExact<
  CreateRoomBody,
  CreateRoomBodySchema
> = true;

const createRoomBodySchema: z.ZodType<CreateRoomBody> =
  createRoomBodySchemaObject;

export type { CreateRoomBody };
export { createRoomBodySchema };
