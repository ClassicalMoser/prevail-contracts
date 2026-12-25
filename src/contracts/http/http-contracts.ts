import type { Route } from '@domain';
import { armyContracts } from './armies';
import { challengeContracts } from './challenges';
import { commandCardContracts } from './command-cards';
import { gameContracts } from './games';
import { roomContracts } from './rooms';
import { unitCardContracts } from './unit-cards';

const httpContracts: readonly Route[] = [
  ...commandCardContracts,
  ...unitCardContracts,
  ...armyContracts,
  ...gameContracts,
  ...roomContracts,
  // SKETCH (see PVP-SKETCH.md): player-vs-player challenges.
  ...challengeContracts,
];

export { httpContracts };
