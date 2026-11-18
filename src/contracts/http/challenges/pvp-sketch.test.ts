import {
  createInitialGameState,
  projectGameForVisibility,
} from '@classicalmoser/prevail-rules/domain';
import type { Game } from '@classicalmoser/prevail-rules/domain';
import {
  blackMiniStarterArmy,
  whiteMiniStarterArmy,
} from '@classicalmoser/prevail-rules/sampleValues';
import { getSeatGameEventsContract } from '../games/get-seat-game-events';
import { getSeatGameRecordContract } from '../games/get-seat-game-record';
import { challengeContracts } from './challenge-contracts';
import { createChallengeContract } from './create-challenge';

// SKETCH (see PVP-SKETCH.md): checks on the shapes the sketch commits to so far.

const armyId = '44444444-4444-4444-8444-444444444444';

// A mini game that has just been dealt, as the server keeps it.
function storedGame(): Game {
  return {
    blackArmy: blackMiniStarterArmy,
    blackPlayer: '22222222-2222-4222-8222-222222222222',
    events: [],
    gameMode: 'mini',
    gameState: createInitialGameState({
      blackArmy: blackMiniStarterArmy,
      gameMode: 'mini',
      whiteArmy: whiteMiniStarterArmy,
    }),
    id: '11111111-1111-4111-8111-111111111111',
    whiteArmy: whiteMiniStarterArmy,
    whitePlayer: '33333333-3333-4333-8333-333333333333',
  };
}

describe('pvp contracts (sketch)', () => {
  it('registers every challenge route', { timeout: 5000 }, () => {
    expect.hasAssertions();

    expect(
      challengeContracts.map(
        (contract) => `${contract.method} ${contract.path}`,
      ),
    ).toStrictEqual([
      'POST /challenges',
      'GET /challenges/open',
      'GET /challenges/mine',
      'POST /challenges/id/:challengeId/accept',
      'POST /challenges/id/:challengeId/decline',
      'DELETE /challenges/id/:challengeId',
    ]);
  });

  it(
    'gives only a correspondence challenge a move deadline',
    { timeout: 5000 },
    () => {
      expect.hasAssertions();

      const { body } = createChallengeContract.validators;
      const base = {
        armyId,
        challengerSide: 'white',
        gameMode: 'mini',
        opponentId: null,
      };

      // An open live challenge needs no deadline, and may not carry one.
      expect(body.safeParse({ ...base, kind: 'live' }).success).toBe(true);
      expect(
        body.safeParse({ ...base, kind: 'live', moveDeadlineHours: 24 })
          .success,
      ).toBe(false);
      // A correspondence challenge must say how long each move may take.
      expect(body.safeParse({ ...base, kind: 'correspondence' }).success).toBe(
        false,
      );
      expect(
        body.safeParse({
          ...base,
          kind: 'correspondence',
          moveDeadlineHours: 24,
        }).success,
      ).toBe(true);
    },
  );

  it(
    "serves a seat's record in either seat's view, never every card",
    { timeout: 5000 },
    () => {
      expect.hasAssertions();

      const { data } = getSeatGameRecordContract.validators;

      expect(
        data.safeParse(projectGameForVisibility(storedGame(), 'whiteSeen'))
          .success,
      ).toBe(true);
      expect(
        data.safeParse(projectGameForVisibility(storedGame(), 'blackSeen'))
          .success,
      ).toBe(true);
      expect(
        data.safeParse(projectGameForVisibility(storedGame(), 'authoritative'))
          .success,
      ).toBe(false);
    },
  );

  it(
    'reads the events cursor from the query string as a whole number',
    { timeout: 5000 },
    () => {
      expect.hasAssertions();

      const { query } = getSeatGameEventsContract.validators;

      expect(query.parse({ after: '3' })).toStrictEqual({ after: 3 });
      expect(query.safeParse({ after: '-1' }).success).toBe(false);
    },
  );
});
