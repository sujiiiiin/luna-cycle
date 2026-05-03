import React, { useState } from 'react'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import styles from './DatePicker.module.css'

export default function DatePicker({ value, onChange, minDate, onClose }) {
  const [currentMonth, setCurrentMonth] = useState(new Date(value))

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const calendarDays = eachDayOfInterval({ start: monthStart, end: monthEnd })

  const handlePrevMonth = () => setCurrentMonth(subMonths(currentMonth, 1))
  const handleNextMonth = () => setCurrentMonth(addMonths(currentMonth, 1))

  const handleDateClick = (date) => {
    onChange(format(date, 'yyyy-MM-dd'))
    onClose?.()
  }

  const selectedDate = new Date(value)
  const min = minDate ? new Date(minDate) : null

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.picker} onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.header}>
          <button className={styles.navBtn} onClick={handlePrevMonth}>
            ←
          </button>
          <div className={styles.monthLabel}>
            {format(currentMonth, 'yyyy年 M月', { locale: zhCN })}
          </div>
          <button className={styles.navBtn} onClick={handleNextMonth}>
            →
          </button>
        </div>

        {/* Weekday headers */}
        <div className={styles.weekdays}>
          {['日', '一', '二', '三', '四', '五', '六'].map(day => (
            <div key={day} className={styles.weekday}>{day}</div>
          ))}
        </div>

        {/* Days */}
        <div className={styles.days}>
          {calendarDays.map(date => {
            const isCurrentMonth = isSameMonth(date, currentMonth)
            const isSelected = isSameDay(date, selectedDate)
            const isDisabled = min && date < min && !isSameDay(date, min)

            return (
              <button
                key={date.toISOString()}
                className={[
                  styles.day,
                  !isCurrentMonth && styles.dayOtherMonth,
                  isSelected && styles.daySelected,
                  isDisabled && styles.dayDisabled
                ].filter(Boolean).join(' ')}
                onClick={() => !isDisabled && handleDateClick(date)}
                disabled={isDisabled}
              >
                {format(date, 'd')}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
