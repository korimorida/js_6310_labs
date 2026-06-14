import React from 'react'

import styles from './Navigation.module.css'

export interface NavigationItem {
  id: string;
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface NavigationProps {
  items: NavigationItem[];
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

export const Navigation: React.FC<NavigationProps> = ({
  items,
  orientation = 'horizontal',
  className = '',
}) => {
  const navigationClass = [
    styles.navigation,
    styles[`navigation--${orientation}`],
    className,
  ].filter(Boolean).join(' ')

  const renderItem = (item: NavigationItem): React.ReactNode => {
    if (item.href) {
      return (
        <a
          key={item.id}
          href={item.href}
          className={styles.navItem}
        >
          {item.label}
        </a>
      )
    }

    return (
      <button
        key={item.id}
        className={styles.navItem}
        onClick={item.onClick}
        type="button"
      >
        {item.label}
      </button>
    )
  }

  return (
    <nav className={navigationClass}>
      <ul className={styles.navList}>
        {items.map((item) => (
          <li key={item.id} className={styles.navListItem}>
            {renderItem(item)}
          </li>
        ))}
      </ul>
    </nav>
  )
}
