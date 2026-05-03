import React, { useState } from 'react'
import {
  format, startOfMonth, endOfMonth, eachDayOfInterval,
  getDay, isSameDay, isSameMonth, isToday, addMonths, subMonths
} from 'date-fns'
import { zhCN } from 'date-fns/locale'
import styles from './Calendar.module.css'

const PHASE_CONFIG = {
  period:      { color: 'var(--phase-period)',      label: '月经期',  emoji: '🩸' },
  follicular:  { color: 'var(--phase-follicular)',  label: '卵泡期',  emoji: '🌱' },
  ovulation:   { color: 'var(--phase-ovulation)',   label: '排卵期',  emoji: '✨' },
  luteal:      { color: 'var(--phase-luteal)',       label: '黄体期',  emoji: '🌙' },
}

const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六']

export default function Calendar({ getPhaseForDate, nextPeriod, onDayClick, cycles }) {
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd })

  // Pad start
  const startPad = getDay(monthStart)
  const paddedDays = [...Array(startPad).fill(null), ...days]

  const next = nextPeriod()
  const daysUntilNext = next
    ? Math.max(0, Math.ceil((next - new Date()) / (1000 * 60 * 60 * 24)))
    : null

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.moonDecor}>
          <MoonSvg />
        </div>
        <div className={styles.headerContent}>
          <h1 className={styles.appName}>Luna</h1>
          {daysUntilNext !== null && (
            <div className={styles.nextPeriodBadge}>
              {daysUntilNext === 0
                ? '今天可能是月经开始日'
                : daysUntilNext <= 3
                ? `预计 ${daysUntilNext} 天后来潮`
                : `下次月经约 ${daysUntilNext} 天后`}
            </div>
          )}
          {cycles.length === 0 && (
            <div className={styles.nextPeriodBadge} style={{ background: 'rgba(212,130,106,0.12)' }}>
              点击日期开始记录
            </div>
          )}
        </div>
      </div>

      {/* Month Navigation */}
      <div className={styles.monthNav}>
        <button
          className={styles.navBtn}
          onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
          aria-label="上个月"
        >
          ‹
        </button>
        <h2 className={styles.monthTitle}>
          {format(currentMonth, 'yyyy年 M月', { locale: zhCN })}
        </h2>
        <button
          className={styles.navBtn}
          onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
          aria-label="下个月"
        >
          ›
        </button>
      </div>

      {/* Weekday Headers */}
      <div className={styles.weekdays}>
        {WEEKDAYS.map(d => (
          <span key={d} className={styles.weekday}>{d}</span>
        ))}
      </div>

      {/* Days Grid */}
      <div className={styles.grid}>
        {paddedDays.map((day, i) => {
          if (!day) return <div key={`pad-${i}`} />

          const phaseInfo = getPhaseForDate(day)
          const phase = phaseInfo?.phase
          const predicted = phaseInfo?.predicted
          const today = isToday(day)
          const inMonth = isSameMonth(day, currentMonth)

          return (
            <button
              key={day.toISOString()}
              className={[
                styles.day,
                phase ? styles[`phase_${phase}`] : '',
                predicted ? styles.predicted : '',
                today ? styles.today : '',
                !inMonth ? styles.outOfMonth : ''
              ].filter(Boolean).join(' ')}
              onClick={() => onDayClick(day)}
              aria-label={format(day, 'M月d日')}
            >
              <span className={styles.dayNum}>{format(day, 'd')}</span>
              {phase && <span className={styles.phaseEmoji}>{PHASE_CONFIG[phase]?.emoji}</span>}
              {today && <span className={styles.todayDot} />}
            </button>
          )
        })}
      </div>

      {/* Legend */}
      <div className={styles.legend}>
        {Object.entries(PHASE_CONFIG).map(([key, val]) => (
          <div key={key} className={styles.legendItem}>
            <span className={styles.legendDot} style={{ background: val.color }} />
            <span className={styles.legendLabel}>{val.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function MoonSvg() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M27 19.5C25.5 25.5 19.5 29.5 13 28C6.5 26.5 2.5 20.5 4 14C5.5 7.5 11.5 3.5 18 5C13 8 11 14 13.5 19C16 24 22 26 27 19.5Z"
        fill="var(--rose)"
        opacity="0.9"
      />
    </svg>
  )
}
