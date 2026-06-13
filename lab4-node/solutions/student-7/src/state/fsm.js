// src/state/fsm.js

const chatStates = {};
const chatData = {};

export const fsm = {
  // Получаем текущее состояние чата
  getState(chatId) {
    return chatStates[chatId] || 'idle';
  },

  // Устанавливаем состояние чата
  setState(chatId, state) {
    chatStates[chatId] = state;
  },

  // Сброс состояния и данных чата
  clearState(chatId) {
    delete chatStates[chatId];
    delete chatData[chatId];
  },

  // Получаем данные чата (например, ресторан, блюдо)
  getData(chatId) {
    return chatData[chatId] || {};
  },

  // Устанавливаем данные чата
  setData(chatId, data) {
    chatData[chatId] = data;
  },

  // Переход по действию
  transition(chatId, action, payload = {}) {
    const state = this.getState(chatId);

    switch (state) {
    case 'idle':
      if (action === 'start_quick_order') {
        this.setState(chatId, 'choosing_restaurant');
        this.setData(chatId, {});
      } else if (action === 'start_delivery') {
        this.setState(chatId, 'tracking_delivery');
        this.setData(chatId, { step: 0 });
      }
      break;

    case 'choosing_restaurant':
      if (action === 'choose_restaurant') {
        this.setState(chatId, 'choosing_dish');
        const data = this.getData(chatId);
        data.restaurant = payload.restaurant;
        this.setData(chatId, data);
      }
      break;

    case 'choosing_dish':
      if (action === 'choose_dish') {
        this.setState(chatId, 'confirming_order');
        const data = this.getData(chatId);
        data.dish = payload.dish;
        this.setData(chatId, data);
      }
      break;

    case 'confirming_order':
      if (action === 'confirm') {
        this.setState(chatId, 'idle');
      } else if (action === 'cancel') {
        this.setState(chatId, 'idle');
        this.setData(chatId, {});
      }
      break;

    case 'tracking_delivery':
      if (action === 'next_step') {
        const data = this.getData(chatId);
        data.step = (data.step || 0) + 1;
        if (data.step >= 4) {
          this.setState(chatId, 'idle');
        }
        this.setData(chatId, data);
      }
      break;

    default:
      this.setState(chatId, 'idle');
      this.setData(chatId, {});
    }
  }
};