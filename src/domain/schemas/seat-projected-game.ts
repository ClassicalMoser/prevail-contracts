import type {
  BlackSeenProjectedGame,
  WhiteSeenProjectedGame,
} from '@classicalmoser/prevail-rules/domain';
import {
  blackSeenProjectedGameSchema,
  whiteSeenProjectedGameSchema,
} from '@classicalmoser/prevail-rules/domain';
import { z } from 'zod';

/**
 * SKETCH (see PVP-SKETCH.md): a game in one seat's view, white's or black's.
 *
 * An HTTP route serves whichever seat the caller holds, so it takes either
 * view. A socket is bound to one seat and takes only that seat's schema.
 */
type SeatProjectedGame = WhiteSeenProjectedGame | BlackSeenProjectedGame;

/** Schema for {@link SeatProjectedGame}. */
const seatProjectedGameSchema: z.ZodType<SeatProjectedGame> =
  z.discriminatedUnion('visibility', [
    whiteSeenProjectedGameSchema,
    blackSeenProjectedGameSchema,
  ]);

export type { SeatProjectedGame };
export { seatProjectedGameSchema };
