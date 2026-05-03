import React, { useState, useEffect } from 'react'
import { format, addDays } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import styles from './LogForm.module.css'
import DatePicker from './DatePicker'

const FLOW_OPTIONS = [
  { value: 'spotting', label: '点滴', emoji: '💧' },
  { value: 'light',    label: '少量', emoji: '🌸' },
  { value: 'medium',   label: '适中', emoji: '🌺' },
  { value: 'heavy',    label: '较多', emoji: '🌹' },
]

const SYMPTOMS = [
  { value: 'cramps',     label: '痛经',   emoji: '😣' },
  { value: 'headache',   label: '头痛',   emoji: '🤕' },
  { value: 'bloating',   label: '腹胀',   emoji: '😮‍💨' },
  { value: 'fatigue',    label: '疲倦',   emoji: '😴' },
  { value: 'backpain',   label: '腰酸',   emoji: '🙍‍♀️' },
  { value: 'nausea',     label: '恶心',   emoji: '🤢' },
  { value: 'acne',       label: '痘痘',   emoji: '😤' },
  { value: 'tender',     label: '胸胀',   emoji: '💔' },
]

const MOODS = [
  { value: 'great',   label: '很好',  emoji: '😊' },
  { value: 'okay',    label: '还行',  emoji: '😐' },
  { value: 'sad',     label: '低落',  emoji: '😢' },
  { value: 'anxious', label: '焦虑',  emoji: '😰' },
  { value: 'irritable', label: '烦躁', emoji: '😤' },
  { value: 'tired',   label: '疲惫',  emoji: '😮‍💨' },
]

export default function LogForm({ selectedDate, existingCycle, onSave, onDelete, onClose }) {
  const [flow, setFlow] = useState(existingCycle?.flow || 'medium')
  const [symptoms, setSymptoms] = useState(existingCycle?.symptoms || [])
  const [mood, setMood] = useState(existingCycle?.mood || null)
  const [notes, setNotes] = useState(existingCycle?.notes || '')
  const [endDate, setEndDate] = useState(
    existingCycle?.endDate || format(addDays(selectedDate, 4), 'yyyy-MM-dd')
  )
  const [showDatePicker, setShowDatePicker] = useState(false)

  const toggleSymptom = (val) => {
    setSymptoms(prev =>
      prev.includes(val) ? prev.filter(s => s !== val) : [...prev, val]
    )
  }

  const handleSave = () => {
    onSave(selectedDate, { flow, symptoms, mood, notes, endDate })
    onClose()
  }

  const dateDisplay = format(selectedDate, 'M月d日 EEEE', { locale: zhCN })

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.sheet} onClick={e => e.stopPropagation()}>
        <div className={styles.handle} />

        {/* Title */}
        <div className={styles.titleRow}>
          <h2 className={styles.title}>
            <span className={styles.dateLabel}>{dateDisplay}</span>
            <br />记录月经
          </h2>
          {existingCycle && (
            <button
              className={styles.deleteBtn}
              onClick={() => { onDelete(format(selectedDate, 'yyyy-MM-dd')); onClose() }}
              aria-label="删除记录"
            >
              删除
            </button>
          )}
        </div>

        <div className={styles.scrollArea}>
          {/* End Date */}
          <Section label="月经结束日期">
            <button
              className={styles.dateDisplayBtn}
              onClick={() => setShowDatePicker(true)}
            >
              {format(new Date(endDate), 'M月d日 EEEE', { locale: zhCN })}
            </button>
          </Section>

          {/* Flow */}
          <Section label="经血量">
            <div className={styles.chipRow}>
              {FLOW_OPTIONS.map(opt => (
                <button
                  key={opt.value}
                  className={[styles.chip, flow === opt.value ? styles.chipActive : ''].join(' ')}
                  onClick={() => setFlow(opt.value)}
                >
                  <span>{opt.emoji}</span>
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          </Section>

          {/* Mood */}
          <Section label="今日心情">
            <div className={styles.chipRow}>
              {MOODS.map(opt => (
                <button
                  key={opt.value}
                  className={[styles.chip, mood === opt.value ? styles.chipActive : ''].join(' ')}
                  onClick={() => setMood(prev => prev === opt.value ? null : opt.value)}
                >
                  <span>{opt.emoji}</span>
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          </Section>

          {/* Symptoms */}
          <Section label="身体感受">
            <div className={styles.chipRow}>
              {SYMPTOMS.map(opt => (
                <button
                  key={opt.value}
                  className={[styles.chip, symptoms.includes(opt.value) ? styles.chipActive : ''].join(' ')}
                  onClick={() => toggleSymptom(opt.value)}
                >
                  <span>{opt.emoji}</span>
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          </Section>

          {/* Notes */}
          <Section label="备注">
            <textarea
              className={styles.notes}
              placeholder="今天有什么想说的吗…"
              value={notes}
              onChange={e => setNotes(e.target.value)}
              rows={3}
            />
          </Section>

          {/* Gentle reminder */}
          <p className={styles.reminder}>
            💛 每一次记录都是对自己的关爱
          </p>
        </div>

        {/* Save */}
        <div className={styles.footer}>
          <button className={styles.saveBtn} onClick={handleSave}>
            保存记录
          </button>
        </div>
      </div>

      {/* Custom Date Picker */}
      {showDatePicker && (
        <DatePicker
          value={endDate}
          onChange={setEndDate}
          minDate={format(selectedDate, 'yyyy-MM-dd')}
          onClose={() => setShowDatePicker(false)}
        />
      )}
    </div>
  )
}

function Section({ label, children }) {
  return (
    <div style={{ marginBottom: '24px' }}>
      <p style={{
        fontSize: '0.72rem',
        fontWeight: 500,
        color: 'var(--text-muted)',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        marginBottom: '10px'
      }}>
        {label}
      </p>
      {children}
    </div>
  )
}
