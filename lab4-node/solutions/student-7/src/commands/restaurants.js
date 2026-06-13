export const showRestaurants = (msg, bot) => {
  const chatId = msg.chat.id;

  const restaurants = [
    { name: 'PizzaPlace', rating: 4.5, promo: 'Скидка 10% на пиццу' },
    { name: 'BurgerHouse', rating: 4.7, promo: 'Комбо-бургер + напиток бесплатно' },
    { name: 'SushiBar', rating: 4.8, promo: '10 роллов по цене 8' }
  ];

  let reply = '🍽 Доступные рестораны:\n\n';

  restaurants.forEach((r) => {
    reply += `• ${r.name} — ⭐ ${r.rating}\n  ${r.promo}\n\n`;
  });

  bot.sendMessage(chatId, reply);
};