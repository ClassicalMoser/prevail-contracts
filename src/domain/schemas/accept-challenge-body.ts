import type { AssertExact } from '@domain/utils';
import { uuidSchema } from './uuid';
import { z } from 'zod';

/**
 * SKETCH (see PVP-SKETCH.md): body for accepting a challenge.
 *
 * The accepting player names their own army here, never earlier, and the
 * challenger never sees it: an army lists its hand. The side is the one the
 * challenger left free.
 */
interface AcceptChallengeBody extends Record<string, unknown> {
  /** One of the accepting player's own armies. */
  armyId: string;
}

const acceptChallengeBodySchemaObject = z
  .object({ armyId: uuidSchema })
  .strict();

type AcceptChallengeBodySchema = z.infer<
  typeof acceptChallengeBodySchemaObject
>;

const _assertExactAcceptChallengeBody: AssertExact<
  AcceptChallengeBody,
  AcceptChallengeBodySchema
> = true;

const acceptChallengeBodySchema: z.ZodType<AcceptChallengeBody> =
  acceptChallengeBodySchemaObject;

export type { AcceptChallengeBody };
export { acceptChallengeBodySchema };
