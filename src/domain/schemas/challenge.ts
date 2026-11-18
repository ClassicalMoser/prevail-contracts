import type { PlayerSide } from '@classicalmoser/prevail-rules/domain';
import { playerSideSchema } from '@classicalmoser/prevail-rules/domain';
import type { AssertExact } from '@domain/utils';
import { moveDeadlineHoursSchema } from './move-deadline-hours';
import type { PlayableGameMode } from './playable-game-mode';
import { playableGameModeSchema } from './playable-game-mode';
import { uuidSchema } from './uuid';
import { z } from 'zod';

/**
 * SKETCH (see PVP-SKETCH.md): a pending challenge, as the lobby and the
 * challenge lists show it.
 *
 * No army is shown: the challenger's army lists their hand. Only pending
 * challenges are listed; an accepted one becomes a game, and a declined or
 * withdrawn one is gone.
 *
 * Players are ids only for now. There is no player profile contract to give
 * a name.
 */
type Challenge = LiveChallenge | CorrespondenceChallenge;

/** Fields every challenge carries, whatever its kind. */
interface ChallengeBase extends Record<string, unknown> {
  /** The challenge's own id, used to accept, decline or withdraw it. */
  id: string;
  /** Rules game mode — mini or standard. */
  gameMode: PlayableGameMode;
  /** The player who made the challenge. */
  challengerId: string;
  /** The side the challenger will play. */
  challengerSide: PlayerSide;
  /** The player challenged, or null for an open challenge. */
  opponentId: string | null;
  /** When the challenge was made, as an ISO 8601 date-time. */
  createdAt: string;
}

/** A challenge to a live game. */
interface LiveChallenge extends ChallengeBase {
  kind: 'live';
}

/** A challenge to a correspondence game. */
interface CorrespondenceChallenge extends ChallengeBase {
  kind: 'correspondence';
  /** Hours each player will have for each move. */
  moveDeadlineHours: number;
}

const challengeBaseShape = {
  id: uuidSchema,
  gameMode: playableGameModeSchema,
  challengerId: uuidSchema,
  challengerSide: playerSideSchema,
  opponentId: uuidSchema.nullable(),
  createdAt: z.iso.datetime(),
};

const challengeSchemaObject = z.discriminatedUnion('kind', [
  z.object({ ...challengeBaseShape, kind: z.literal('live') }).strict(),
  z
    .object({
      ...challengeBaseShape,
      kind: z.literal('correspondence'),
      moveDeadlineHours: moveDeadlineHoursSchema,
    })
    .strict(),
]);

type ChallengeSchema = z.infer<typeof challengeSchemaObject>;

const _assertExactChallenge: AssertExact<Challenge, ChallengeSchema> = true;

const challengeSchema: z.ZodType<Challenge> = challengeSchemaObject;

export type { Challenge, CorrespondenceChallenge, LiveChallenge };
export { challengeSchema };
