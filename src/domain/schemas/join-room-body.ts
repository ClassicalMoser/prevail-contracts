import type { AssertExact } from '@domain/utils';
import { uuidSchema } from './uuid';
import { z } from 'zod';

/**
 * Body for joining a room.
 *
 * The joining player names their own army here, and the creator never sees
 * it: an army lists its hand. The side is the one the creator left free.
 */
interface JoinRoomBody extends Record<string, unknown> {
  /** One of the joining player's own armies. */
  armyId: string;
}

const joinRoomBodySchemaObject = z.object({ armyId: uuidSchema }).strict();

type JoinRoomBodySchema = z.infer<typeof joinRoomBodySchemaObject>;

const _assertExactJoinRoomBody: AssertExact<JoinRoomBody, JoinRoomBodySchema> =
  true;

const joinRoomBodySchema: z.ZodType<JoinRoomBody> = joinRoomBodySchemaObject;

export type { JoinRoomBody };
export { joinRoomBodySchema };
