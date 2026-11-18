import type { Route } from '@domain';
import { createBotVsBotGameContract } from './create-bot-vs-bot-game';
import { createVsBotGameContract } from './create-vs-bot-game';
import { getGameReplayContract } from './get-game-replay';

const gameContracts: readonly Route[] = [
  createVsBotGameContract,
  createBotVsBotGameContract,
  getGameReplayContract,
] as const;

export { gameContracts };
