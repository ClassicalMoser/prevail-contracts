import type { AssertExact } from '@domain/utils';
import { z } from 'zod';

/**
 * SKETCH (see PVP-SKETCH.md): query for the events a seat has not seen yet.
 *
 * Events carry no number. Their position in the game's stream is the cursor,
 * so `after` is how many events the client already holds. The query string
 * arrives as text and is read as a whole number.
 */
interface GameEventsQuery extends Record<string, unknown> {
  /** How many events the client already holds; 0 for all of them. */
  after: number;
}

const gameEventsQuerySchemaObject = z
  .object({ after: z.coerce.number().int().min(0) })
  .strict();

type GameEventsQuerySchema = z.infer<typeof gameEventsQuerySchemaObject>;

const _assertExactGameEventsQuery: AssertExact<
  GameEventsQuery,
  GameEventsQuerySchema
> = true;

const gameEventsQuerySchema: z.ZodType<GameEventsQuery, unknown> =
  gameEventsQuerySchemaObject;

export type { GameEventsQuery };
export { gameEventsQuerySchema };
