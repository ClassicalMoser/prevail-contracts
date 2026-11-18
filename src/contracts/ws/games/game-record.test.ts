import type { Game } from '@classicalmoser/prevail-rules/domain';
import {
  createInitialGameState,
  projectGameForVisibility,
} from '@classicalmoser/prevail-rules/domain';
import {
  blackMiniStarterArmy,
  whiteMiniStarterArmy,
} from '@classicalmoser/prevail-rules/sampleValues';
import { getGameReplayContract } from '@contracts/http/games/get-game-replay';
import { blackInGameWsContract } from './black-in-game';
import { botVsBotInGameWsContract } from './bot-vs-bot-in-game';
import { whiteInGameWsContract } from './white-in-game';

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

describe('game record after a reload', () => {
  it('gives each seat the game in its own view', { timeout: 5000 }, () => {
    expect.hasAssertions();

    const white = projectGameForVisibility(storedGame(), 'whiteSeen');
    const black = projectGameForVisibility(storedGame(), 'blackSeen');

    expect(
      whiteInGameWsContract.validators.outbound.gameRecord.safeParse(white)
        .success,
    ).toBe(true);
    expect(
      blackInGameWsContract.validators.outbound.gameRecord.safeParse(black)
        .success,
    ).toBe(true);
  });

  it("refuses the other seat's game on a seat", { timeout: 5000 }, () => {
    expect.hasAssertions();

    const black = projectGameForVisibility(storedGame(), 'blackSeen');

    expect(
      whiteInGameWsContract.validators.outbound.gameRecord.safeParse(black)
        .success,
    ).toBe(false);
  });

  it(
    'gives the bot-vs-bot watcher the game with every card in view',
    { timeout: 5000 },
    () => {
      expect.hasAssertions();

      const authoritative = projectGameForVisibility(
        storedGame(),
        'authoritative',
      );
      const whiteSeen = projectGameForVisibility(storedGame(), 'whiteSeen');
      const { gameRecord } = botVsBotInGameWsContract.validators.outbound;

      expect(gameRecord.safeParse(authoritative).success).toBe(true);
      expect(gameRecord.safeParse(whiteSeen).success).toBe(false);
    },
  );

  it(
    'replays a finished game whole, armies included',
    { timeout: 5000 },
    () => {
      expect.hasAssertions();

      const game = storedGame();

      expect(getGameReplayContract.validators.data.parse(game)).toStrictEqual(
        game,
      );
    },
  );
});
