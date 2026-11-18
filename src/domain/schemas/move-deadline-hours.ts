import { z } from 'zod';

/**
 * SKETCH (see PVP-SKETCH.md): how long a correspondence player has for each
 * move, in whole hours.
 *
 * The bounds are placeholders: at least an hour, at most two weeks.
 */
const moveDeadlineHoursSchema: z.ZodType<number> = z
  .number()
  .int()
  .min(1)
  .max(336);

export { moveDeadlineHoursSchema };
