// tests/trackDelivery.test.js
import { trackDelivery } from '../src/commands/trackDelivery.js';
import { jest, describe, test, beforeEach, afterEach } from '@jest/globals';

describe('trackDelivery', () => {
  let bot;
  let msg;

  beforeEach(() => {
    jest.useFakeTimers();
    bot = { sendMessage: jest.fn() };
    msg = { chat: { id: 123 } };
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('sends all delivery steps', () => {
    trackDelivery(msg, bot);

    // fast-forward таймеры
    jest.runAllTimers();

    expect(bot.sendMessage).toHaveBeenCalledTimes(4);
    expect(bot.sendMessage).toHaveBeenCalledWith(123, 'Курьер забрал заказ');
    expect(bot.sendMessage).toHaveBeenCalledWith(123, 'Курьер в пути');
    expect(bot.sendMessage).toHaveBeenCalledWith(123, 'Осталось 10 минут');
    expect(bot.sendMessage).toHaveBeenCalledWith(123, 'Заказ доставлен');
  });
});