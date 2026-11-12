import type { Route } from '@domain';
import { createBotVsBotGameContract } from './create-bot-vs-bot-game';
import { createVsBotGameContract } from './create-vs-bot-game';

const gameContracts: readonly Route[] = [
  createVsBotGameContract,
  createBotVsBotGameContract,
] as const;

export { gameContracts };
