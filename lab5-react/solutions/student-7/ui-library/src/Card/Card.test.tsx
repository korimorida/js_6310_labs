import { render, screen } from '@testing-library/react'

import { Card } from './Card'

describe('Card', () => {
  test('renders children correctly', () => {
    render(
      <Card>
        <span>Test content</span>
      </Card>
    )

    expect(screen.getByText('Test content')).toBeInTheDocument()
  })

  test('renders title when provided', () => {
    render(
      <Card title="My Card">
        <span>Content</span>
      </Card>
    )

    expect(screen.getByText('My Card')).toBeInTheDocument()
  })

  test('does not render title when not provided', () => {
    render(
      <Card>
        <span>Content</span>
      </Card>
    )

    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
  })

  test('applies default card class', () => {
    const { container } = render(
      <Card>
        Content
      </Card>
    )

    expect(container.firstChild).toHaveClass('card')
  })

  test('applies additional className', () => {
    const { container } = render(
      <Card className="custom-class">
        Content
      </Card>
    )

    expect(container.firstChild).toHaveClass('custom-class')
  })

  test('renders title with correct tag and class', () => {
    render(
      <Card title="Hello">
        Content
      </Card>
    )

    const title = screen.getByText('Hello')

    expect(title.tagName).toBe('H3')
    expect(title).toHaveClass('card__title')
  })
})