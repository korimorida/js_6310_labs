// tests/fsm.test.js
import { fsm } from '../src/state/fsm.js';

describe('FSM module', () => {
  const chatId = 123;

  afterEach(() => {
    fsm.clearState(chatId);
  });

  test('initial state is idle', () => {
    expect(fsm.getState(chatId)).toBe('idle');
    expect(fsm.getData(chatId)).toEqual({});
  });

  test('start quick order sets state to choosing_restaurant', () => {
    fsm.transition(chatId, 'start_quick_order');
    expect(fsm.getState(chatId)).toBe('choosing_restaurant');
    expect(fsm.getData(chatId)).toEqual({});
  });

  test('choosing restaurant sets state to choosing_dish and stores restaurant', () => {
    fsm.transition(chatId, 'start_quick_order');
    fsm.transition(chatId, 'choose_restaurant', { restaurant: 'PizzaPlace' });

    expect(fsm.getState(chatId)).toBe('choosing_dish');
    expect(fsm.getData(chatId)).toEqual({ restaurant: 'PizzaPlace' });
  });

  test('choosing dish sets state to confirming_order and stores dish', () => {
    fsm.transition(chatId, 'start_quick_order');
    fsm.transition(chatId, 'choose_restaurant', { restaurant: 'PizzaPlace' });
    fsm.transition(chatId, 'choose_dish', { dish: 'Pizza' });

    expect(fsm.getState(chatId)).toBe('confirming_order');
    expect(fsm.getData(chatId)).toEqual({ restaurant: 'PizzaPlace', dish: 'Pizza' });
  });

  test('confirming order resets state to idle', () => {
    fsm.transition(chatId, 'start_quick_order');
    fsm.transition(chatId, 'choose_restaurant', { restaurant: 'PizzaPlace' });
    fsm.transition(chatId, 'choose_dish', { dish: 'Pizza' });
    fsm.transition(chatId, 'confirm');

    expect(fsm.getState(chatId)).toBe('idle');
    expect(fsm.getData(chatId)).toEqual({ restaurant: 'PizzaPlace', dish: 'Pizza' });
  });

  test('canceling order resets state and clears data', () => {
    fsm.transition(chatId, 'start_quick_order');
    fsm.transition(chatId, 'choose_restaurant', { restaurant: 'PizzaPlace' });
    fsm.transition(chatId, 'choose_dish', { dish: 'Pizza' });
    fsm.transition(chatId, 'cancel');

    expect(fsm.getState(chatId)).toBe('idle');
    expect(fsm.getData(chatId)).toEqual({});
  });

  test('tracking delivery increments step and resets to idle at the end', () => {
    fsm.transition(chatId, 'start_delivery');

    expect(fsm.getState(chatId)).toBe('tracking_delivery');
    expect(fsm.getData(chatId)).toEqual({ step: 0 });

    fsm.transition(chatId, 'next_step');
    expect(fsm.getData(chatId).step).toBe(1);

    fsm.transition(chatId, 'next_step');
    fsm.transition(chatId, 'next_step');
    fsm.transition(chatId, 'next_step'); // шаг 4
    expect(fsm.getState(chatId)).toBe('idle');
  });
});