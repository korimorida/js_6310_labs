import { createRoot } from 'react-dom/client'

jest.mock('react-dom/client', () => ({
  createRoot: jest.fn(() => ({
    render: jest.fn(),
  })),
}))

import './main'

describe('main.tsx', () => {
  test('renders app into root', () => {
    expect(createRoot).toHaveBeenCalled()
  })
})