import { useState, useEffect, useCallback } from 'react'
import { addDays, differenceInDays, isWithinInterval, parseISO, format, startOfDay } from 'date-fns'

const STORAGE_KEY = 'luna_cycles'
const SETTINGS_KEY = 'luna_settings'

const DEFAULT_SETTINGS = {
  cycleLength: 28,
  periodLength: 5,
  name: ''
}

export function useCycle() {
  const [cycles, setCycles] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : []
    } catch { return [] }
  })

  const [settings, setSettings] = useState(() => {
    try {
      const stored = localStorage.getItem(SETTINGS_KEY)
      return stored ? { ...DEFAULT_SETTINGS, ...JSON.parse(stored) } : DEFAULT_SETTINGS
    } catch { return DEFAULT_SETTINGS }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cycles))
  }, [cycles])

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
  }, [settings])

  // Add or update a cycle entry
  const logPeriod = useCallback((startDate, data = {}) => {
    const key = format(startOfDay(new Date(startDate)), 'yyyy-MM-dd')
    setCycles(prev => {
      const existing = prev.findIndex(c => c.startDate === key)
      const entry = {
        startDate: key,
        endDate: data.endDate || format(addDays(new Date(startDate), settings.periodLength - 1), 'yyyy-MM-dd'),
        flow: data.flow || 'medium',
        symptoms: data.symptoms || [],
        mood: data.mood || null,
        notes: data.notes || '',
        updatedAt: new Date().toISOString()
      }
      if (existing >= 0) {
        const updated = [...prev]
        updated[existing] = entry
        return updated
      }
      return [...prev, entry].sort((a, b) => a.startDate.localeCompare(b.startDate))
    })
  }, [settings.periodLength])

  const deleteCycle = useCallback((startDate) => {
    setCycles(prev => prev.filter(c => c.startDate !== startDate))
  }, [])

  // Get the phase for a given date
  const getPhaseForDate = useCallback((date) => {
    const dateStr = format(startOfDay(new Date(date)), 'yyyy-MM-dd')
    const dateObj = new Date(dateStr)

    // Check if it's a period day
    for (const cycle of cycles) {
      const start = new Date(cycle.startDate)
      const end = new Date(cycle.endDate)
      if (isWithinInterval(dateObj, { start, end })) {
        return { phase: 'period', cycle }
      }
    }

    // Predict based on last cycle
    if (cycles.length === 0) return { phase: null }

    const lastCycle = cycles[cycles.length - 1]
    const lastStart = new Date(lastCycle.startDate)
    const daysSinceLast = differenceInDays(dateObj, lastStart)

    if (daysSinceLast < 0) {
      // Before last cycle — check previous patterns
      return { phase: null }
    }

    const cycleDay = (daysSinceLast % settings.cycleLength) + 1

    if (cycleDay <= settings.periodLength) return { phase: 'period', predicted: true }
    if (cycleDay <= 13) return { phase: 'follicular', predicted: true }
    if (cycleDay <= 16) return { phase: 'ovulation', predicted: true }
    return { phase: 'luteal', predicted: true }
  }, [cycles, settings])

  // Predict next period
  const nextPeriod = useCallback(() => {
    if (cycles.length === 0) return null
    const lastStart = new Date(cycles[cycles.length - 1].startDate)
    return addDays(lastStart, settings.cycleLength)
  }, [cycles, settings.cycleLength])

  // Average cycle length from real data
  const avgCycleLength = useCallback(() => {
    if (cycles.length < 2) return settings.cycleLength
    const lengths = []
    for (let i = 1; i < cycles.length; i++) {
      lengths.push(differenceInDays(new Date(cycles[i].startDate), new Date(cycles[i - 1].startDate)))
    }
    return Math.round(lengths.reduce((a, b) => a + b, 0) / lengths.length)
  }, [cycles, settings.cycleLength])

  return {
    cycles,
    settings,
    setSettings,
    logPeriod,
    deleteCycle,
    getPhaseForDate,
    nextPeriod,
    avgCycleLength
  }
}
