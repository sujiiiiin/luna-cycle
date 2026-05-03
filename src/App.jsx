import React, { useState } from 'react'
import { format } from 'date-fns'
import Calendar from './components/Calendar.jsx'
import LogForm from './components/LogForm.jsx'
import Stats from './components/Stats.jsx'
import BottomNav from './components/BottomNav.jsx'
import { useCycle } from './hooks/useCycle.js'

export default function App() {
  const [activeTab, setActiveTab] = useState('calendar')
  const [selectedDay, setSelectedDay] = useState(null)

  const {
    cycles,
    settings,
    logPeriod,
    deleteCycle,
    getPhaseForDate,
    nextPeriod,
    avgCycleLength
  } = useCycle()

  const handleDayClick = (day) => {
    setSelectedDay(day)
  }

  const existingCycle = selectedDay
    ? cycles.find(c => c.startDate === format(selectedDay, 'yyyy-MM-dd'))
    : null

  return (
    <>
      <main>
        {activeTab === 'calendar' && (
          <Calendar
            getPhaseForDate={getPhaseForDate}
            nextPeriod={nextPeriod}
            onDayClick={handleDayClick}
            cycles={cycles}
          />
        )}
        {activeTab === 'stats' && (
          <Stats
            cycles={cycles}
            avgCycleLength={avgCycleLength}
            nextPeriod={nextPeriod}
            settings={settings}
          />
        )}
      </main>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />

      {selectedDay && (
        <LogForm
          selectedDate={selectedDay}
          existingCycle={existingCycle}
          onSave={logPeriod}
          onDelete={deleteCycle}
          onClose={() => setSelectedDay(null)}
        />
      )}
    </>
  )
}
