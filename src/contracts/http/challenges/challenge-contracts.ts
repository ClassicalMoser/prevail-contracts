import type { Route } from '@domain';
import { acceptChallengeContract } from './accept-challenge';
import { createChallengeContract } from './create-challenge';
import { declineChallengeContract } from './decline-challenge';
import { getMyChallengesContract } from './get-my-challenges';
import { getOpenChallengesContract } from './get-open-challenges';
import { withdrawChallengeContract } from './withdraw-challenge';

/** SKETCH (see PVP-SKETCH.md): every challenge route. */
const challengeContracts: readonly Route[] = [
  createChallengeContract,
  getOpenChallengesContract,
  getMyChallengesContract,
  acceptChallengeContract,
  declineChallengeContract,
  withdrawChallengeContract,
] as const;

export { challengeContracts };
