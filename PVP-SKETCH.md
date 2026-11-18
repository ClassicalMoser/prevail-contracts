# PvP contracts — sketch

Status: **SKETCH**, started 2026-11-18. Nothing here is agreed beyond the four
decisions below. Shapes, paths and status codes may all change. Every file
that belongs to this sketch says `SKETCH` in its doc comment and points here,
so `grep -rn SKETCH src` lists them.

Do not build server or client features on these yet without checking with the
author.

## Decided

1. **Pairing**: a direct challenge to a named player, or an open challenge
   that anyone may take from the lobby.
2. **Two kinds of game, chosen at creation**: `live` games are played over the
   seat WebSockets; `correspondence` games are played over HTTP, with a
   deadline per move.
3. **Armies**: each player names their own army, the challenger on creating
   and the opponent on accepting. Neither is shown to the other: an army lists
   its hand, and hands are secret (rules §1.4).
4. **First cut includes**: resign, abandon/timeout, a list of my games, and a
   your-turn signal on that list.

## Routes

| Route                                      | What                                          |
| ------------------------------------------ | --------------------------------------------- |
| `POST /challenges`                         | Challenge a player, or post an open challenge |
| `GET /challenges/open`                     | The lobby: open challenges by other players   |
| `GET /challenges/mine`                     | My pending challenges, incoming and outgoing  |
| `POST /challenges/id/:challengeId/accept`  | Take the challenge with my army; makes a game |
| `POST /challenges/id/:challengeId/decline` | The challenged player says no                 |
| `DELETE /challenges/id/:challengeId`       | The challenger withdraws                      |
| `GET /games/mine`                          | My PvP games, with whose turn it is           |
| `GET /games/id/:gameId/record`             | The game in my seat's view                    |
| `GET /games/id/:gameId/events?after=n`     | My seat's events from position `n` on         |
| `POST /games/id/:gameId/choices`           | Submit a choice (correspondence)              |
| `POST /games/id/:gameId/resign`            | Concede (either kind)                         |

Live games reuse `/ws/games/id/:gameId/white` and `/black`. The seat sockets
gain an outbound `opponentConnection` message for the disconnect timeout.

## Open questions

- **Rules support for resign and timeout.** Rules' `gameOver` effect carries
  only the winner. Resignation and forfeit need events (or a `reason` on
  `gameOver`), and an entry point outside the normal flow of play. Until then
  the server cannot record either in the game's events, so a replay would not
  show why the game ended.
- **Player names.** Challenges and game summaries carry player ids only. There
  is no player profile contract to look a name up.
- **Side choice.** The challenger names a side. A "random" option is not in
  the sketch.
- **Live disconnect grace.** How long before `forfeitAt`, and whether it is
  per game or fixed, is the server's call; the contract only carries the time.
- **Correspondence deadline.** `moveDeadlineHours` is whole hours, 1 to 336
  (two weeks). Bounds are a placeholder. While both players owe a choice at
  once (choosing cards, §4.1.1), both are on the clock.
- **Who can see a challenge.** A direct challenge is visible to its two
  players only; an open one to everyone with `game:play`. Accepting your own
  challenge is refused (status code not settled; 409 assumed).
- **Bot games in `GET /games/mine`.** PvP only for now.
- **Event cursor.** `after` counts events in the game's stream, which carry no
  number of their own; position in `Game.events` is the cursor (rules
  ENGINES.md). The response does not echo the cursor back.
- **Choice submission response.** Returns my updated record. Returning only
  the events since my last submission would be lighter.
