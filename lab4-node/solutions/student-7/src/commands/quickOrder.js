const userStates = {};
const previousOrders = {};

export const startQuickOrder = (msg, bot) => {
  const chatId = msg.chat.id;

  userStates[chatId] = 'CHOOSING_RESTAURANT';

  if (!previousOrders[chatId]) {
    previousOrders[chatId] = [];
  }

  let reply = 'Выберите ресторан:\n';
  reply += '1. PizzaPlace\n2. BurgerHouse\n3. SushiBar\n4. Использовать последний заказ\n';

  bot.sendMessage(chatId, reply);
};

export const handleQuickOrder = (msg, bot) => {
  const chatId = msg.chat.id;
  const text = msg.text;

  const state = userStates[chatId];
  if (!state) return;

  switch (state) {
  case 'CHOOSING_RESTAURANT':
    if (text === '4') {
      const last = previousOrders[chatId]?.slice(-1)[0];

      if (!last) {
        bot.sendMessage(chatId, 'Нет предыдущего заказа. Начните новый заказ.');
        userStates[chatId] = null;
        return;
      }

      userStates[chatId] = 'CONFIRM_ORDER';

      bot.sendMessage(
        chatId,
        `Повторить заказ:\n${last.restaurant}: ${last.dish}\n\nПодтвердите (да/нет)`
      );
      return;
    }

    if (text === '1' || text === '2' || text === '3') {
      const map = {
        '1': 'PizzaPlace',
        '2': 'BurgerHouse',
        '3': 'SushiBar'
      };

      const restaurant = map[text];

      userStates[chatId] = 'CHOOSING_DISH';
      userStates[chatId + '_restaurant'] = restaurant;

      bot.sendMessage(
        chatId,
        'Выберите блюдо:\n1. Pizza\n2. Burger\n3. Sushi'
      );
      return;
    }

    bot.sendMessage(chatId, 'Введите 1, 2, 3 или 4');
    return;

  case 'CHOOSING_DISH':
    if (['1', '2', '3'].includes(text)) {
      const dishMap = {
        '1': 'Pizza',
        '2': 'Burger',
        '3': 'Sushi'
      };

      const dish = dishMap[text];
      const restaurant = userStates[chatId + '_restaurant'];

      const order = { restaurant, dish };

      previousOrders[chatId].push(order);

      userStates[chatId] = 'CONFIRM_ORDER';

      bot.sendMessage(
        chatId,
        `Ваш заказ:\n${restaurant}: ${dish}\n\nПодтвердить? (да/нет)`
      );
      return;
    }

    bot.sendMessage(chatId, 'Выберите 1, 2 или 3');
    return;

  case 'CONFIRM_ORDER':
    if (text.toLowerCase() === 'да') {
      const last = previousOrders[chatId].slice(-1)[0];

      bot.sendMessage(
        chatId,
        `Заказ подтверждён: ${last.restaurant}: ${last.dish}`
      );

      userStates[chatId] = null;
      return;
    }

    if (text.toLowerCase() === 'нет') {
      previousOrders[chatId].pop();

      bot.sendMessage(chatId, 'Заказ отменён. Начните заново /quick_order');

      userStates[chatId] = null;
      return;
    }

    bot.sendMessage(chatId, 'Ответьте "да" или "нет"');
    return;

  default:
    userStates[chatId] = null;
  }
};