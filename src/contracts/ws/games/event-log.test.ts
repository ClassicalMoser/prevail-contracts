import type { Event } from '@classicalmoser/prevail-rules/domain';
import { projectEventForVisibility } from '@classicalmoser/prevail-rules/domain';
import { blackMiniStarterArmy } from '@classicalmoser/prevail-rules/sampleValues';
import { blackInGameWsContract } from './black-in-game';
import { botVsBotInGameWsContract } from './bot-vs-bot-in-game';
import { whiteInGameWsContract } from './white-in-game';

// Black picks its card for the round. White must not see which.
function blackChoosesCard(): Event {
  const [card] = blackMiniStarterArmy.commandCards;
  if (card === undefined) {
    throw new Error('The mini starter army has no command cards');
  }
  return {
    eventType: 'playerChoice',
    choiceType: 'chooseCard',
    player: 'black',
    card,
  };
}

describe('event log after a reload', () => {
  it('gives a seat the log projected for that seat', { timeout: 5000 }, () => {
    expect.hasAssertions();

    const event = blackChoosesCard();
    const whiteLog = [projectEventForVisibility(event, 'white')];
    const blackLog = [projectEventForVisibility(event, 'black')];

    expect(
      whiteInGameWsContract.validators.outbound.eventLog.parse(whiteLog),
    ).toStrictEqual(whiteLog);
    expect(
      blackInGameWsContract.validators.outbound.eventLog.parse(blackLog),
    ).toStrictEqual(blackLog);
  });

  it(
    'gives the bot-vs-bot watcher the whole log, unprojected',
    { timeout: 5000 },
    () => {
      expect.hasAssertions();

      const log = [blackChoosesCard()];

      expect(
        botVsBotInGameWsContract.validators.outbound.eventLog.parse(log),
      ).toStrictEqual(log);
    },
  );
});
