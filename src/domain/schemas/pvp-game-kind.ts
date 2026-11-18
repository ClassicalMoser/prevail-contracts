import { z } from 'zod';

/**
 * SKETCH (see PVP-SKETCH.md): the two kinds of player-vs-player game, chosen
 * when the challenge is made.
 *
 * `live`: both players at the table at once, over the seat WebSockets.
 * `correspondence`: played over HTTP, one move at a time, with a deadline
 * per move.
 */
const pvpGameKinds = ['live', 'correspondence'] as const;

type PvpGameKind = (typeof pvpGameKinds)[number];

/** Schema for {@link PvpGameKind}. */
const pvpGameKindSchema: z.ZodType<PvpGameKind> = z.enum(pvpGameKinds);

export type { PvpGameKind };
export { pvpGameKinds, pvpGameKindSchema };
