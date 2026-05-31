import { useCallback, useMemo, useRef, useState } from 'react'
import { Toolbar } from './components/Toolbar'
import { WeeklyPlanner } from './components/WeeklyPlanner'
import { usePlannerState } from './hooks/usePlannerState'
import { exportPlannerPdf } from './utils/exportPlannerPdf'

function App() {
  const anchor = useMemo(() => new Date(), [])
  const plannerRef = useRef<HTMLElement>(null)
  const [exporting, setExporting] = useState(false)
  const { weekKey, state, saved, updateDay, updateWeeklyGoals } =
    usePlannerState(anchor)

  const handleDownload = useCallback(async () => {
    const el = plannerRef.current
    if (!el) return

    setExporting(true)
    try {
      await exportPlannerPdf(el, `weekly-planner-${weekKey}.pdf`)
    } catch {
      alert('Could not generate PDF. Please try again.')
    } finally {
      setExporting(false)
    }
  }, [weekKey])

  return (
    <div className="app">
      <Toolbar
        saved={saved}
        exporting={exporting}
        onDownload={handleDownload}
      />
      <WeeklyPlanner
        ref={plannerRef}
        state={state}
        onDayChange={updateDay}
        onWeeklyGoalsChange={updateWeeklyGoals}
        anchor={anchor}
      />
    </div>
  )
}

export default App
