import { startQuickOrder, handleQuickOrder } from '../src/commands/quickOrder.js';
import { jest, describe, test, expect, beforeEach } from '@jest/globals';

describe('quickOrder flow', () => {
  let bot;
  let msg;

  beforeEach(() => {
    bot = { sendMessage: jest.fn() };
    msg = { chat: { id: 123 } };
  });

  test('startQuickOrder sends restaurant list', () => {
    startQuickOrder(msg, bot);
    expect(bot.sendMessage).toHaveBeenCalledWith(
      123,
      expect.stringContaining('Выберите ресторан')
    );
  });

  test('choosing last order without previous should warn', () => {
    msg.text = '4';
    handleQuickOrder(msg, bot);
    expect(bot.sendMessage).toHaveBeenCalledWith(
      123,
      'Нет предыдущего заказа. Начните новый заказ.'
    );
  });

  test('choosing restaurant and dish then confirm order', () => {
    // начинаем новый заказ
    startQuickOrder(msg, bot);

    // выбираем ресторан 1
    msg.text = '1';
    handleQuickOrder(msg, bot);
    expect(bot.sendMessage).toHaveBeenCalledWith(
      123,
      expect.stringContaining('Выберите блюдо')
    );

    // выбираем блюдо 2
    msg.text = '2';
    handleQuickOrder(msg, bot);
    expect(bot.sendMessage).toHaveBeenCalledWith(
      123,
      expect.stringContaining('Ваш заказ:')
    );

    // подтверждаем заказ
    msg.text = 'да';
    handleQuickOrder(msg, bot);
    expect(bot.sendMessage).toHaveBeenCalledWith(
      123,
      expect.stringContaining('Заказ подтверждён:')
    );
  });

  test('cancel order removes last order', () => {
    startQuickOrder(msg, bot);
    msg.text = '1';
    handleQuickOrder(msg, bot);
    msg.text = '2';
    handleQuickOrder(msg, bot);

    // Отмена
    msg.text = 'нет';
    handleQuickOrder(msg, bot);
    expect(bot.sendMessage).toHaveBeenCalledWith(
      123,
      'Заказ отменён. Начните заново /quick_order'
    );
  });
});