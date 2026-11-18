import type { PlayerSide } from '@classicalmoser/prevail-rules/domain';
import { playerSideSchema } from '@classicalmoser/prevail-rules/domain';
import type { AssertExact } from '@domain/utils';
import type { PlayableGameMode } from './playable-game-mode';
import { playableGameModeSchema } from './playable-game-mode';
import type { PvpGameKind } from './pvp-game-kind';
import { pvpGameKindSchema } from './pvp-game-kind';
import { uuidSchema } from './uuid';
import { z } from 'zod';

/**
 * SKETCH (see PVP-SKETCH.md): who owes the next move, from the caller's seat.
 *
 * This is the your-turn signal. `both` is when the two sides choose at once,
 * as they do their cards for the round (§4.1.1). `nobody` is a finished game,
 * or one where the server owes an effect rather than a player owing a choice.
 */
const pvpToMoveValues = ['me', 'opponent', 'both', 'nobody'] as const;

type PvpToMove = (typeof pvpToMoveValues)[number];

/** Whether a game is still being played. */
const pvpGameStatuses = ['inPlay', 'finished'] as const;

type PvpGameStatus = (typeof pvpGameStatuses)[number];

/**
 * SKETCH (see PVP-SKETCH.md): one PvP game as `GET /games/mine` lists it.
 *
 * Enough to draw a list and say whose turn it is. Opening the game takes the
 * record route (correspondence) or the seat socket (live).
 */
interface PvpGameSummary extends Record<string, unknown> {
  /** The game's id. */
  id: string;
  /** Live or correspondence. */
  kind: PvpGameKind;
  /** Rules game mode — mini or standard. */
  gameMode: PlayableGameMode;
  /** The other player. Id only until there is a player profile contract. */
  opponentId: string;
  /** The side the caller plays. */
  mySide: PlayerSide;
  /** Whether the game is still being played. */
  status: PvpGameStatus;
  /** Who owes the next move, from the caller's seat. */
  toMove: PvpToMove;
  /**
   * When the player on the move forfeits, as an ISO 8601 date-time.
   * Correspondence games in play only; null for live games and finished ones.
   */
  moveDeadline: string | null;
  /** The winner of a finished game; null while it is in play. */
  winner: PlayerSide | null;
}

const pvpGameSummarySchemaObject = z
  .object({
    id: uuidSchema,
    kind: pvpGameKindSchema,
    gameMode: playableGameModeSchema,
    opponentId: uuidSchema,
    mySide: playerSideSchema,
    status: z.enum(pvpGameStatuses),
    toMove: z.enum(pvpToMoveValues),
    moveDeadline: z.iso.datetime().nullable(),
    winner: playerSideSchema.nullable(),
  })
  .strict();

type PvpGameSummarySchema = z.infer<typeof pvpGameSummarySchemaObject>;

const _assertExactPvpGameSummary: AssertExact<
  PvpGameSummary,
  PvpGameSummarySchema
> = true;

const pvpGameSummarySchema: z.ZodType<PvpGameSummary> =
  pvpGameSummarySchemaObject;

export type { PvpGameStatus, PvpGameSummary, PvpToMove };
export { pvpGameSummarySchema };
