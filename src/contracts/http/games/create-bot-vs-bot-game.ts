import type { Game } from '@classicalmoser/prevail-rules/domain';
import { gameSchema } from '@classicalmoser/prevail-rules/domain';
import type {
  CreateBotVsBotGameBody,
  CreatedPostRoute,
  EmptyObject,
} from '@domain';
import { createBotVsBotGameBodySchema, emptyObjectSchema } from '@domain';

/**
 * Creates a bot-vs-bot game for the authenticated player.
 * Returns the authoritative opening game. No choice has been played.
 * Both army ids must be owned by the caller; that check stays in the use case.
 */
const createBotVsBotGameContract: CreatedPostRoute<
  EmptyObject,
  EmptyObject,
  CreateBotVsBotGameBody,
  Game
> = {
  path: '/games/bot-vs-bot',
  auth: {
    authRequired: true,
    permissionsRequired: ['game:play'],
  },
  method: 'POST',
  successStatus: 201,
  validators: {
    params: emptyObjectSchema,
    query: emptyObjectSchema,
    body: createBotVsBotGameBodySchema,
    data: gameSchema,
  },
};

export { createBotVsBotGameContract };
