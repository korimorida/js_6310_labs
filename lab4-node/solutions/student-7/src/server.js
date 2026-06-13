import TelegramBot from 'node-telegram-bot-api';
import dotenv from 'dotenv';

import { startQuickOrder, handleQuickOrder } from './commands/quickOrder.js';
import { showRestaurants } from './commands/restaurants.js';
import { trackDelivery } from './commands/trackDelivery.js';

export default function runServer() {
  dotenv.config();

  const token = process.env.TELEGRAM_BOT_TOKEN;

  if (!token) {
    throw new Error('TELEGRAM_BOT_TOKEN is not defined in .env');
  }

  const bot = new TelegramBot(token, { polling: true });

  // ===== Commands =====
  bot.onText(/\/restaurants/, (msg) => showRestaurants(msg, bot));

  bot.onText(/\/quick_order/, (msg) => startQuickOrder(msg, bot));

  bot.onText(/\/track_delivery/, (msg) => trackDelivery(msg, bot));

  // ===== FSM handler =====
  bot.on('message', (msg) => {
    handleQuickOrder(msg, bot);
  });

  console.log('Bot started...');
}