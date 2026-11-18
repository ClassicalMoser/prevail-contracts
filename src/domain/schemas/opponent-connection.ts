import type { AssertExact } from '@domain/utils';
import { z } from 'zod';

/**
 * SKETCH (see PVP-SKETCH.md): whether the other player in a live game is at
 * the table.
 *
 * Sent on a seat socket when the opponent connects or drops. A player who
 * stays away past `forfeitAt` loses the game. How long the grace lasts is the
 * server's call.
 */
interface OpponentConnection extends Record<string, unknown> {
  /** Whether the opponent's socket is open. */
  connected: boolean;
  /**
   * When the absent opponent forfeits, as an ISO 8601 date-time; null while
   * they are connected.
   */
  forfeitAt: string | null;
}

const opponentConnectionSchemaObject = z
  .object({
    connected: z.boolean(),
    forfeitAt: z.iso.datetime().nullable(),
  })
  .strict();

type OpponentConnectionSchema = z.infer<typeof opponentConnectionSchemaObject>;

const _assertExactOpponentConnection: AssertExact<
  OpponentConnection,
  OpponentConnectionSchema
> = true;

const opponentConnectionSchema: z.ZodType<OpponentConnection> =
  opponentConnectionSchemaObject;

export type { OpponentConnection };
export { opponentConnectionSchema };
