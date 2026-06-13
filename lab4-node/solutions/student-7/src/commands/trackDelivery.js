export const trackDelivery = (msg, bot) => {
  const chatId = msg.chat.id;

  const steps = [
    'Курьер забрал заказ',
    'Курьер в пути',
    'Осталось 10 минут',
    'Заказ доставлен'
  ];

  let i = 0;

  const interval = setInterval(() => {
    if (i >= steps.length) return clearInterval(interval);

    bot.sendMessage(chatId, steps[i]);
    i++;
  }, 2000);
};