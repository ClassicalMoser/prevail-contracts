import type { EmptyObject, GetRoute, Room } from '@domain';
import { emptyObjectSchema, roomSchema } from '@domain';
import { z } from 'zod';

/**
 * The rooms the caller may join now: those opened by other players whose
 * creator is connected and waiting.
 *
 * The caller's own room is not listed. No filtering or paging yet.
 */
const getOpenRoomsContract: GetRoute<EmptyObject, EmptyObject, Room[]> = {
  path: '/rooms/open',
  auth: {
    authRequired: true,
    permissionsRequired: ['game:play'],
  },
  method: 'GET',
  validators: {
    params: emptyObjectSchema,
    query: emptyObjectSchema,
    data: z.array(roomSchema),
  },
};

export { getOpenRoomsContract };
