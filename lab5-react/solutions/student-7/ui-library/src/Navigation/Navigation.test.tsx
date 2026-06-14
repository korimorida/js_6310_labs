import { render, screen, fireEvent } from '@testing-library/react'

import { Navigation, NavigationItem } from './Navigation'

describe('Navigation', () => {
  const mockItems: NavigationItem[] = [
    { id: '1', label: 'Home', href: '/' },
    { id: '2', label: 'About', href: '/about' },
  ]

  test('renders navigation with items', () => {
    render(<Navigation items={mockItems} />)

    expect(screen.getByText('Home')).toBeInTheDocument()

    expect(screen.getByText('About')).toBeInTheDocument()
  })

  test('renders links when href is provided', () => {
    render(<Navigation items={mockItems} />)

    const homeLink = screen.getByText('Home')

    expect(homeLink).toBeInstanceOf(HTMLAnchorElement)

    expect(homeLink).toHaveAttribute('href', '/')
  })

  test('renders buttons when href is not provided', () => {
    const itemsWithButton: NavigationItem[] = [
      { id: '1', label: 'Action', onClick: jest.fn() },
    ]

    render(<Navigation items={itemsWithButton} />)

    const actionButton = screen.getByText('Action')

    expect(actionButton).toBeInstanceOf(HTMLButtonElement)
  })

  test('calls onClick handler when button item is clicked', () => {
    const handleClick = jest.fn()
    const itemsWithButton: NavigationItem[] = [
      { id: '1', label: 'Click Me', onClick: handleClick },
    ]

    render(<Navigation items={itemsWithButton} />)

    fireEvent.click(screen.getByText('Click Me'))

    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  test('applies horizontal class by default', () => {
    const { container } = render(<Navigation items={mockItems} />)

    const nav = container.querySelector('nav')

    expect(nav).toHaveClass('navigation--horizontal')
  })

  test('applies vertical class when orientation is vertical', () => {
    const { container } = render(
      <Navigation items={mockItems} orientation="vertical" />
    )

    const nav = container.querySelector('nav')

    expect(nav).toHaveClass('navigation--vertical')
  })

  test('applies custom className', () => {
    const { container } = render(
      <Navigation items={mockItems} className="custom-nav" />
    )

    const nav = container.querySelector('nav')

    expect(nav).toHaveClass('custom-nav')
  })

  test('renders empty navigation with no items', () => {
    const { container } = render(<Navigation items={[]} />)

    const items = container.querySelectorAll('.navListItem')

    expect(items).toHaveLength(0)
  })

  test('handles mixed items (links and buttons)', () => {
    const mixedItems: NavigationItem[] = [
      { id: '1', label: 'Home', href: '/' },
      { id: '2', label: 'Action', onClick: jest.fn() },
      { id: '3', label: 'About', href: '/about' },
    ]

    render(<Navigation items={mixedItems} />)

    expect(screen.getByText('Home')).toBeInstanceOf(HTMLAnchorElement)

    expect(screen.getByText('Action')).toBeInstanceOf(HTMLButtonElement)

    expect(screen.getByText('About')).toBeInstanceOf(HTMLAnchorElement)
  })

  test('preserves item order', () => {
    const items: NavigationItem[] = [
      { id: '1', label: 'First', href: '/' },
      { id: '2', label: 'Second', href: '/second' },
      { id: '3', label: 'Third', href: '/third' },
    ]

    const { container } = render(<Navigation items={items} />)

    const navItems = container.querySelectorAll('.navListItem')

    expect(navItems).toHaveLength(3)

    expect(navItems[0].textContent).toBe('First')

    expect(navItems[1].textContent).toBe('Second')

    expect(navItems[2].textContent).toBe('Third')
  })

  test('renders with ul and li elements for semantic HTML', () => {
    const { container } = render(<Navigation items={mockItems} />)

    const ul = container.querySelector('ul')

    const listItems = container.querySelectorAll('li')

    expect(ul).toBeInTheDocument()

    expect(listItems).toHaveLength(mockItems.length)
  })
})
