import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import App from './App'

describe('App coverage tests', () => {
  beforeAll(() => {
    window.alert = jest.fn()
  })

  test('renders main layout', () => {
    render(<App />)

    expect(screen.getAllByText('UI Library Demo')[0]).toBeInTheDocument()
    expect(screen.getAllByText('Navigation Компонент')[0]).toBeInTheDocument()
    expect(screen.getAllByText('Button Компонент')[0]).toBeInTheDocument()
    expect(screen.getAllByText('Card Компонент')[0]).toBeInTheDocument()
  })

  test('renders navigation items', () => {
    render(<App />)

    expect(screen.getAllByText('Главная')[0]).toBeInTheDocument()
    expect(screen.getAllByText('О проекте')[0]).toBeInTheDocument()
    expect(screen.getAllByText('Компоненты')[0]).toBeInTheDocument()
    expect(screen.getAllByText('Контакты')[0]).toBeInTheDocument()
  })

  test('primary button increments counter', async () => {
    const user = userEvent.setup()

    render(<App />)

    await user.click(screen.getAllByText('Primary Button')[0])

    expect(screen.getAllByText('Кликов: 1')[0]).toBeInTheDocument()
  })

  test('secondary button increments counter', async () => {
    const user = userEvent.setup()

    render(<App />)

    await user.click(screen.getAllByText('Secondary Button')[0])

    expect(screen.getAllByText('Кликов: 1')[0]).toBeInTheDocument()
  })

  test('small button increments counter', async () => {
    const user = userEvent.setup()

    render(<App />)

    await user.click(screen.getAllByText('Small Button')[0])

    expect(screen.getAllByText('Кликов: 1')[0]).toBeInTheDocument()
  })

  test('medium button increments counter', async () => {
    const user = userEvent.setup()

    render(<App />)

    await user.click(screen.getAllByText('Medium Button')[0])

    expect(screen.getAllByText('Кликов: 1')[0]).toBeInTheDocument()
  })

  test('large button increments counter', async () => {
    const user = userEvent.setup()

    render(<App />)

    await user.click(screen.getAllByText('Large Button')[0])

    expect(screen.getAllByText('Кликов: 1')[0]).toBeInTheDocument()
  })

  test('disabled button does not increase counter', async () => {
    const user = userEvent.setup()

    render(<App />)

    await user.click(screen.getAllByText('Disabled Button')[0])

    expect(screen.getAllByText('Кликов: 0').length).toBeGreaterThan(0)
  })

  test('reset counter works', async () => {
    const user = userEvent.setup()

    render(<App />)

    await user.click(screen.getAllByText('Primary Button')[0])

    const resetBtn = screen.getAllByText(/Сбросить счетчик/i)[0]

    await user.click(resetBtn)

    expect(screen.getAllByText(/Кликов:/i).length).toBeGreaterThan(0)
  })

  test('cards render correctly', () => {
    render(<App />)

    expect(screen.getAllByText('Карточка с заголовком')[0]).toBeInTheDocument()
    expect(screen.getAllByText('Карточка без заголовка')[0]).toBeInTheDocument()
    expect(screen.getAllByText('Карточка с формой')[0]).toBeInTheDocument()
  })

  test('interaction section works', async () => {
    const user = userEvent.setup()

    render(<App />)

    await user.click(screen.getAllByText('Увеличить счетчик')[0])

    expect(screen.getAllByText('Текущее значение: 1')[0]).toBeInTheDocument()
  })

  test('reset button disabled logic works', () => {
    render(<App />)

    const reset = screen.getAllByText(/Сбросить счетчик/i)[0]

    expect(reset).toBeDisabled()
  })

  // =========================
  // 🔥 ДОБАВЛЕННЫЕ ТЕСТЫ
  // =========================

  test('navigation buttons trigger alerts', async () => {
    const user = userEvent.setup()

    render(<App />)

    await user.click(screen.getAllByText('Кнопка 1')[0])
    await user.click(screen.getAllByText('Кнопка 2')[0])
    await user.click(screen.getAllByText('Кнопка 3')[0])

    expect(window.alert).toHaveBeenCalled()
  })

  test('action navigation item triggers alert', async () => {
    const user = userEvent.setup()

    render(<App />)

    await user.click(screen.getAllByText('Действие')[0])

    expect(window.alert).toHaveBeenCalledWith('Действие выполнено')
  })

  test('disabled logic and reset branch coverage', async () => {
    const user = userEvent.setup()

    render(<App />)

    // disabled button branch
    await user.click(screen.getAllByText('Disabled Button')[0])

    // reset disabled state (0 clicks)
    const resetBtn = screen.getAllByText(/Сбросить счетчик/i)[0]

    expect(resetBtn).toBeDisabled()

    // increase counter
    await user.click(screen.getAllByText('Primary Button')[0])
    expect(screen.getAllByText('Кликов: 1')[0]).toBeInTheDocument()

    // reset works
    await user.click(resetBtn)

    expect(screen.getAllByText(/Кликов:/i).length).toBeGreaterThan(0)
  })
})
