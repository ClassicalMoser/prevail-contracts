import { httpContracts } from '../http-contracts';
import { createRoomContract } from './create-room';
import { getOpenRoomsContract } from './get-open-rooms';
import { joinRoomContract } from './join-room';
import { roomContracts } from './room-contracts';

const armyId = '44444444-4444-4444-8444-444444444444';
const roomId = '55555555-5555-4555-8555-555555555555';

describe('room contracts', () => {
  it(
    'registers every room route among the HTTP contracts',
    { timeout: 5000 },
    () => {
      expect.hasAssertions();

      expect(
        roomContracts.map((route) => `${route.method} ${route.path}`),
      ).toStrictEqual([
        'POST /rooms',
        'GET /rooms/open',
        'POST /rooms/id/:roomId/join',
      ]);
      expect(httpContracts).toStrictEqual(
        expect.arrayContaining([...roomContracts]),
      );
    },
  );

  it('opens a room with a mode and one army', { timeout: 5000 }, () => {
    expect.hasAssertions();

    const body = { armyId, gameMode: 'mini' };

    expect(createRoomContract.validators.body.parse(body)).toStrictEqual(body);
  });

  it('refuses a second army when opening a room', { timeout: 5000 }, () => {
    expect.hasAssertions();

    // The creator names their own army only; the other player's is theirs to name.
    const parsed = createRoomContract.validators.body.safeParse({
      armyId,
      blackArmyId: armyId,
      gameMode: 'mini',
    });

    expect(parsed.success).toBe(false);
  });

  it('refuses a side named when opening a room', { timeout: 5000 }, () => {
    expect.hasAssertions();

    // The server assigns the sides; a player may not ask for one.
    const parsed = createRoomContract.validators.body.safeParse({
      armyId,
      gameMode: 'mini',
      side: 'white',
    });

    expect(parsed.success).toBe(false);
  });

  it(
    'answers the creator with the room and the side the server assigned',
    { timeout: 5000 },
    () => {
      expect.hasAssertions();

      const seat = { gameId: roomId, side: 'black' };

      expect(createRoomContract.validators.data.parse(seat)).toStrictEqual(
        seat,
      );
    },
  );

  it('lists an open room by id and mode alone', { timeout: 5000 }, () => {
    expect.hasAssertions();

    const rooms = [{ gameMode: 'standard', id: roomId }];

    expect(getOpenRoomsContract.validators.data.parse(rooms)).toStrictEqual(
      rooms,
    );
  });

  it('refuses a listed room that shows an army', { timeout: 5000 }, () => {
    expect.hasAssertions();

    // An army lists its hand, and hands are secret.
    const parsed = getOpenRoomsContract.validators.data.safeParse([
      { armyId, gameMode: 'standard', id: roomId },
    ]);

    expect(parsed.success).toBe(false);
  });

  it('refuses a listed room that shows a side', { timeout: 5000 }, () => {
    expect.hasAssertions();

    // A listed side would let a player pick their side by picking a room.
    const parsed = getOpenRoomsContract.validators.data.safeParse([
      { creatorSide: 'black', gameMode: 'standard', id: roomId },
    ]);

    expect(parsed.success).toBe(false);
  });

  it(
    'answers a join with the game and the joining side',
    { timeout: 5000 },
    () => {
      expect.hasAssertions();

      const joined = { gameId: roomId, side: 'black' };

      expect(joinRoomContract.validators.body.parse({ armyId })).toStrictEqual({
        armyId,
      });
      expect(joinRoomContract.validators.data.parse(joined)).toStrictEqual(
        joined,
      );
    },
  );
});
