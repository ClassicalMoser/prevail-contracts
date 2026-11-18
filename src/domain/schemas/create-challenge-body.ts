import type { PlayerSide } from '@classicalmoser/prevail-rules/domain';
import { playerSideSchema } from '@classicalmoser/prevail-rules/domain';
import type { AssertExact } from '@domain/utils';
import { moveDeadlineHoursSchema } from './move-deadline-hours';
import type { PlayableGameMode } from './playable-game-mode';
import { playableGameModeSchema } from './playable-game-mode';
import { uuidSchema } from './uuid';
import { z } from 'zod';

/**
 * SKETCH (see PVP-SKETCH.md): body for challenging another player.
 *
 * The challenger names their own army only. The opponent names theirs on
 * accepting, and neither is shown to the other: an army lists its hand.
 *
 * `opponentId` set: a direct challenge, which only that player may accept.
 * `opponentId` null: an open challenge, listed in the lobby for anyone.
 *
 * Discriminated on `kind`, because only correspondence games have a move
 * deadline.
 */
type CreateChallengeBody =
  | CreateLiveChallengeBody
  | CreateCorrespondenceChallengeBody;

/** Fields every challenge carries, whatever its kind. */
interface CreateChallengeBodyBase extends Record<string, unknown> {
  /** Rules game mode — mini or standard. */
  gameMode: PlayableGameMode;
  /** The side the challenger will play. The opponent gets the other. */
  challengerSide: PlayerSide;
  /** One of the challenger's own armies. */
  armyId: string;
  /** The player challenged, or null for an open challenge. */
  opponentId: string | null;
}

/** A challenge to a live game, played over the seat sockets. */
interface CreateLiveChallengeBody extends CreateChallengeBodyBase {
  kind: 'live';
}

/** A challenge to a correspondence game, played over HTTP. */
interface CreateCorrespondenceChallengeBody extends CreateChallengeBodyBase {
  kind: 'correspondence';
  /** Hours each player has for each move before they forfeit. */
  moveDeadlineHours: number;
}

const createChallengeBodyBaseShape = {
  gameMode: playableGameModeSchema,
  challengerSide: playerSideSchema,
  armyId: uuidSchema,
  opponentId: uuidSchema.nullable(),
};

const createChallengeBodySchemaObject = z.discriminatedUnion('kind', [
  z
    .object({ ...createChallengeBodyBaseShape, kind: z.literal('live') })
    .strict(),
  z
    .object({
      ...createChallengeBodyBaseShape,
      kind: z.literal('correspondence'),
      moveDeadlineHours: moveDeadlineHoursSchema,
    })
    .strict(),
]);

type CreateChallengeBodySchema = z.infer<
  typeof createChallengeBodySchemaObject
>;

const _assertExactCreateChallengeBody: AssertExact<
  CreateChallengeBody,
  CreateChallengeBodySchema
> = true;

const createChallengeBodySchema: z.ZodType<CreateChallengeBody> =
  createChallengeBodySchemaObject;

export type {
  CreateChallengeBody,
  CreateCorrespondenceChallengeBody,
  CreateLiveChallengeBody,
};
export { createChallengeBodySchema };
