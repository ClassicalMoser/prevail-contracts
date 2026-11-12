import type {
  CreateBotVsBotGameBody,
  CreatedPostRoute,
  EmptyObject,
} from '@domain';
import {
  createBotVsBotGameBodySchema,
  emptyObjectSchema,
  uuidSchema,
} from '@domain';

/**
 * Creates a bot-vs-bot game for the authenticated player.
 * Returns the new game id — connect via the bot-vs-bot game WebSocket.
 * Both army ids must be owned by the caller; that check stays in the use case.
 */
const createBotVsBotGameContract: CreatedPostRoute<
  EmptyObject,
  EmptyObject,
  CreateBotVsBotGameBody,
  string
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
    data: uuidSchema,
  },
};

export { createBotVsBotGameContract };
