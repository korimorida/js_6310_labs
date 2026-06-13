import { showRestaurants } from '../src/commands/restaurants.js';
import { jest, describe, test, expect, beforeEach } from '@jest/globals';

describe('showRestaurants', () => {
  let bot;
  let msg;

  beforeEach(() => {
    bot = { sendMessage: jest.fn() };
    msg = { chat: { id: 1 } };
  });

  test('should send restaurants list', () => {
    showRestaurants(msg, bot);

    expect(bot.sendMessage).toHaveBeenCalledTimes(1);

    const reply = bot.sendMessage.mock.calls[0][1];

    expect(reply).toContain('Доступные рестораны');
    expect(reply).toContain('PizzaPlace');
    expect(reply).toContain('BurgerHouse');
    expect(reply).toContain('SushiBar');
  });
});