import type { AssertExact } from './assert-exact';
import { uuidSchema } from '@domain/schemas';
import { z } from 'zod';

/** Path parameters for one room. */
interface RoomParams extends Record<string, unknown> {
  /** The UUID of the room. */
  roomId: string;
}

/** Schema for room route path parameters. */
const roomParamsSchema: z.ZodSchema<RoomParams> = z.object({
  roomId: uuidSchema,
});

type _assertExactRoomParamsSchema = AssertExact<
  RoomParams,
  z.infer<typeof roomParamsSchema>
>;

export type { RoomParams };
export { roomParamsSchema };
