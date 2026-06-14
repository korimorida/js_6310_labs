import { Button } from './Button/Button'
import { Card } from './Card/Card'
import { Navigation } from './Navigation/Navigation'

import * as Components from './index'

describe('components barrel export', () => {
  test('exports Button', () => {
    expect(Components.Button).toBe(Button)
  })

  test('exports Card', () => {
    expect(Components.Card).toBe(Card)
  })

  test('exports Navigation', () => {
    expect(Components.Navigation).toBe(Navigation)
  })
})