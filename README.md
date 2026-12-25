# Prevail Contracts

HTTP and WebSocket contracts for the web-based board game **Prevail: Ancient Battles**, shared between server and clients. Schemas are written with [Zod](https://zod.dev).

> **Work in progress:** expect breaking changes. The player-vs-player contracts (challenges, seat records, choices, resigning) are a sketch and may change in any way.

## Install

```bash
npm install @classicalmoser/prevail-contracts @classicalmoser/prevail-rules
```

`@classicalmoser/prevail-rules` is a peer dependency.

## Entry points

| Import                                        | Contents                     |
| --------------------------------------------- | ---------------------------- |
| `@classicalmoser/prevail-contracts`           | Everything                   |
| `@classicalmoser/prevail-contracts/contracts` | HTTP and WebSocket contracts |
| `@classicalmoser/prevail-contracts/domain`    | Schemas, types and roles     |

```typescript
import { httpContracts, wsContracts } from '@classicalmoser/prevail-contracts';
```

## License

ISC
