import React from 'react'
import { format, differenceInDays } from 'date-fns'
import styles from './Stats.module.css'

export default function Stats({ cycles, avgCycleLength, nextPeriod, settings }) {
  const last = cycles[cycles.length - 1]
  const next = nextPeriod()

  const avgPeriodLength = cycles.length > 0
    ? Math.round(cycles.reduce((acc, c) => {
        return acc + differenceInDays(new Date(c.endDate), new Date(c.startDate)) + 1
      }, 0) / cycles.length)
    : settings.periodLength

  const commonSymptoms = (() => {
    const counts = {}
    cycles.forEach(c => (c.symptoms || []).forEach(s => { counts[s] = (counts[s] || 0) + 1 }))
    return Object.entries(counts).sort((a,b) => b[1]-a[1]).slice(0, 3).map(([s]) => s)
  })()

  const SYMPTOM_LABELS = {
    cramps: '痛经', headache: '头痛', bloating: '腹胀',
    fatigue: '疲倦', backpain: '腰酸', nausea: '恶心',
    acne: '痘痘', tender: '胸胀'
  }

  return (
    <div className={styles.container}>
      <div className={styles.headerArea}>
        <h2 className={styles.title}>周期洞察</h2>
        <p className={styles.subtitle}>了解你的身体节律</p>
      </div>

      {cycles.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>🌙</div>
          <p className={styles.emptyText}>记录几次月经后，这里会显示你的周期规律</p>
        </div>
      ) : (
        <>
          <div className={styles.statsGrid}>
            <StatCard
              value={avgCycleLength()}
              unit="天"
              label="平均周期"
              color="var(--rose)"
            />
            <StatCard
              value={avgPeriodLength}
              unit="天"
              label="平均经期"
              color="var(--phase-period)"
            />
            <StatCard
              value={cycles.length}
              unit="次"
              label="已记录周期"
              color="var(--phase-luteal)"
            />
            {next && (
              <StatCard
                value={Math.max(0, Math.ceil((next - new Date()) / 86400000))}
                unit="天后"
                label="预计下次"
                color="var(--phase-follicular)"
              />
            )}
          </div>

          {last && (
            <div className={styles.lastCycle}>
              <h3 className={styles.sectionTitle}>上次月经</h3>
              <div className={styles.lastCycleCard}>
                <div className={styles.lcRow}>
                  <span className={styles.lcLabel}>开始日期</span>
                  <span className={styles.lcValue}>{format(new Date(last.startDate), 'M月d日')}</span>
                </div>
                <div className={styles.lcRow}>
                  <span className={styles.lcLabel}>结束日期</span>
                  <span className={styles.lcValue}>{format(new Date(last.endDate), 'M月d日')}</span>
                </div>
                <div className={styles.lcRow}>
                  <span className={styles.lcLabel}>经血量</span>
                  <span className={styles.lcValue}>
                    {{ spotting: '点滴', light: '少量', medium: '适中', heavy: '较多' }[last.flow] || '—'}
                  </span>
                </div>
              </div>
            </div>
          )}

          {commonSymptoms.length > 0 && (
            <div className={styles.symptomsSection}>
              <h3 className={styles.sectionTitle}>常见症状</h3>
              <div className={styles.symptomChips}>
                {commonSymptoms.map(s => (
                  <span key={s} className={styles.symptomChip}>
                    {SYMPTOM_LABELS[s]}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className={styles.affirmation}>
            <p>「关注自己的身体，是最温柔的自我照护」</p>
          </div>
        </>
      )}
    </div>
  )
}

function StatCard({ value, unit, label, color }) {
  return (
    <div className={styles.statCard}>
      <div className={styles.statValue} style={{ color }}>
        {value}<span className={styles.statUnit}>{unit}</span>
      </div>
      <div className={styles.statLabel}>{label}</div>
    </div>
  )
}
