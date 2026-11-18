import type { AssertExact } from './assert-exact';
import { uuidSchema } from '@domain/schemas';
import { z } from 'zod';

/** SKETCH (see PVP-SKETCH.md): path parameters for one challenge. */
interface ChallengeParams extends Record<string, unknown> {
  /** The UUID of the challenge. */
  challengeId: string;
}

/** Schema for challenge route path parameters. */
const challengeParamsSchema: z.ZodSchema<ChallengeParams> = z.object({
  challengeId: uuidSchema,
});

type _assertExactChallengeParamsSchema = AssertExact<
  ChallengeParams,
  z.infer<typeof challengeParamsSchema>
>;

export type { ChallengeParams };
export { challengeParamsSchema };
