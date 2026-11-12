import type { WsContract } from '@domain';
import { blackInGameWsContract } from './black-in-game';
import { botVsBotInGameWsContract } from './bot-vs-bot-in-game';
import { whiteInGameWsContract } from './white-in-game';

const gameWsContracts: readonly WsContract[] = [
  whiteInGameWsContract,
  blackInGameWsContract,
  botVsBotInGameWsContract,
] as const;

export { gameWsContracts };
