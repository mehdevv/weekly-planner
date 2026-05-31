import { forwardRef } from 'react'
import type { PlannerState } from '../hooks/usePlannerState'
import {
  formatDayDate,
  formatDayKey,
  formatDayName,
  formatWeekRange,
  getCurrentWeekDays,
} from '../utils/weekDates'

type WeeklyPlannerProps = {
  state: PlannerState
  onDayChange: (dayKey: string, value: string) => void
  onWeeklyGoalsChange: (value: string) => void
  anchor?: Date
}

export const WeeklyPlanner = forwardRef<HTMLElement, WeeklyPlannerProps>(
  function WeeklyPlanner(
    { state, onDayChange, onWeeklyGoalsChange, anchor = new Date() },
    ref,
  ) {
    const weekDays = getCurrentWeekDays(anchor)

    return (
      <article ref={ref} className="planner" id="planner-export">
        <header className="planner__header">
          <h1 className="planner__title">WEEKLY PLANNER</h1>
          <div className="planner__subtitle">
            <span className="planner__rule" aria-hidden="true" />
            <p className="planner__week-range">
              THIS WEEK: {formatWeekRange(anchor)}
            </p>
            <span className="planner__rule" aria-hidden="true" />
          </div>
        </header>

        <div className="planner__grid">
          {weekDays.map((date) => {
            const dayKey = formatDayKey(date)
            return (
              <div key={dayKey} className="planner__column">
                <div className="planner__day-header">
                  <span className="planner__day-name">
                    {formatDayName(date)}
                  </span>
                  <span className="planner__day-date">
                    {formatDayDate(date)}
                  </span>
                </div>
                <textarea
                  className="planner__day-notes"
                  value={state.days[dayKey] ?? ''}
                  onChange={(e) => onDayChange(dayKey, e.target.value)}
                  aria-label={`Notes for ${formatDayName(date)}`}
                  placeholder=""
                />
              </div>
            )
          })}
        </div>

        <section className="planner__goals">
          <h2 className="planner__goals-title">WEEKLY GOALS</h2>
          <textarea
            className="planner__goals-input"
            value={state.weeklyGoals}
            onChange={(e) => onWeeklyGoalsChange(e.target.value)}
            aria-label="Weekly goals"
            placeholder=""
          />
        </section>
      </article>
    )
  },
)
