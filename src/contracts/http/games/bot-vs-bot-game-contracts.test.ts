import { createEmptyGameState } from '@classicalmoser/prevail-rules/domain';
import { whiteInGameWsContract } from '@contracts/ws/games/white-in-game';
import { botVsBotInGameWsContract } from '@contracts/ws/games/bot-vs-bot-in-game';
import { gameWsContracts } from '@contracts/ws/games/game-ws-contracts';
import { uuidSchema } from '@domain';
import { createBotVsBotGameContract } from './create-bot-vs-bot-game';
import { createVsBotGameContract } from './create-vs-bot-game';
import { gameContracts } from './game-contracts';

describe('bot-vs-bot game contracts', () => {
  it('registers create beside vs-bot', { timeout: 5000 }, () => {
    expect.hasAssertions();

    expect(gameContracts.map((contract) => contract.path)).toStrictEqual([
      '/games/vs-bot',
      '/games/bot-vs-bot',
      '/games/id/:gameId/replay',
      // SKETCH (see PVP-SKETCH.md): player-vs-player games.
      '/games/mine',
      '/games/id/:gameId/record',
      '/games/id/:gameId/events',
      '/games/id/:gameId/choices',
      '/games/id/:gameId/resign',
    ]);
  });

  it(
    'creates with 201 and returns the game id, as vs-bot does',
    { timeout: 5000 },
    () => {
      expect.hasAssertions();

      expect(createBotVsBotGameContract.successStatus).toBe(201);
      expect(createBotVsBotGameContract.validators.data).toBe(uuidSchema);
      expect(createVsBotGameContract.validators.data).toBe(uuidSchema);
    },
  );

  it(
    'registers the bot-vs-bot socket beside the seats',
    { timeout: 5000 },
    () => {
      expect.hasAssertions();

      expect(gameWsContracts.map((contract) => contract.path)).toStrictEqual([
        '/ws/games/id/:gameId/white',
        '/ws/games/id/:gameId/black',
        '/ws/games/id/:gameId/bot-vs-bot',
      ]);
    },
  );

  it(
    'snapshots the authoritative game state, which a seat cannot accept',
    { timeout: 5000 },
    () => {
      expect.hasAssertions();

      const state = createEmptyGameState('mini');

      expect(state.visibility).toBe('authoritative');
      expect(
        botVsBotInGameWsContract.validators.outbound.gameSnapshot.safeParse(
          state,
        ).success,
      ).toBe(true);
      expect(
        whiteInGameWsContract.validators.outbound.gameSnapshot.safeParse(state)
          .success,
      ).toBe(false);
    },
  );

  it('requires game:play on create and the socket', { timeout: 5000 }, () => {
    expect.hasAssertions();

    for (const contract of [
      createBotVsBotGameContract,
      botVsBotInGameWsContract,
    ]) {
      expect(contract.auth).toStrictEqual({
        authRequired: true,
        permissionsRequired: ['game:play'],
      });
    }
  });
});
