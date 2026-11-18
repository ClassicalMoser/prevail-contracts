import type { Route } from '@domain';
import { createBotVsBotGameContract } from './create-bot-vs-bot-game';
import { createVsBotGameContract } from './create-vs-bot-game';
import { getGameReplayContract } from './get-game-replay';
import { getMyPvpGamesContract } from './get-my-pvp-games';
import { getSeatGameRecordContract } from './get-seat-game-record';
import { getSeatGameEventsContract } from './get-seat-game-events';
import { submitPvpChoiceContract } from './submit-pvp-choice';
import { resignPvpGameContract } from './resign-pvp-game';

const gameContracts: readonly Route[] = [
  createVsBotGameContract,
  createBotVsBotGameContract,
  getGameReplayContract,
  // SKETCH (see PVP-SKETCH.md): player-vs-player games.
  getMyPvpGamesContract,
  getSeatGameRecordContract,
  getSeatGameEventsContract,
  submitPvpChoiceContract,
  resignPvpGameContract,
] as const;

export { gameContracts };
