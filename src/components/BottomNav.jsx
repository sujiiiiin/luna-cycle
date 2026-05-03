import React from 'react'
import styles from './BottomNav.module.css'

const TABS = [
  {
    id: 'calendar',
    label: '日历',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="3" y="4" width="16" height="15" rx="3" stroke={active ? 'var(--rose-deep)' : 'var(--text-muted)'} strokeWidth="1.5" fill="none"/>
        <path d="M3 8h16" stroke={active ? 'var(--rose-deep)' : 'var(--text-muted)'} strokeWidth="1.5"/>
        <path d="M7 2v3M15 2v3" stroke={active ? 'var(--rose-deep)' : 'var(--text-muted)'} strokeWidth="1.5" strokeLinecap="round"/>
        <rect x="7" y="12" width="3" height="3" rx="1" fill={active ? 'var(--rose)' : 'var(--text-muted)'} opacity={active ? 1 : 0.5}/>
      </svg>
    )
  },
  {
    id: 'stats',
    label: '洞察',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M4 16l4-5 4 3 4-7" stroke={active ? 'var(--rose-deep)' : 'var(--text-muted)'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="18" cy="7" r="2" fill={active ? 'var(--rose)' : 'var(--text-muted)'} opacity={active ? 1 : 0.5}/>
      </svg>
    )
  }
]

export default function BottomNav({ activeTab, onTabChange }) {
  return (
    <nav className={styles.nav}>
      {TABS.map(tab => (
        <button
          key={tab.id}
          className={[styles.tab, activeTab === tab.id ? styles.active : ''].join(' ')}
          onClick={() => onTabChange(tab.id)}
          aria-label={tab.label}
          aria-current={activeTab === tab.id ? 'page' : undefined}
        >
          <span className={styles.iconWrap}>{tab.icon(activeTab === tab.id)}</span>
          <span className={styles.label}>{tab.label}</span>
        </button>
      ))}
    </nav>
  )
}
