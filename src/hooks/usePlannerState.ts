import { useCallback, useEffect, useRef, useState } from 'react'
import {
  formatDayKey,
  getCurrentWeekDays,
  getWeekKey,
} from '../utils/weekDates'

export type PlannerState = {
  days: Record<string, string>
  weeklyGoals: string
}

const STORAGE_PREFIX = 'weekly-planner:v1:'
const SAVE_DEBOUNCE_MS = 300

function emptyState(anchor = new Date()): PlannerState {
  const days: Record<string, string> = {}
  for (const date of getCurrentWeekDays(anchor)) {
    days[formatDayKey(date)] = ''
  }
  return { days, weeklyGoals: '' }
}

function loadState(weekKey: string, anchor: Date): PlannerState {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + weekKey)
    if (!raw) return emptyState(anchor)

    const parsed = JSON.parse(raw) as PlannerState
    const base = emptyState(anchor)
    return {
      days: { ...base.days, ...parsed.days },
      weeklyGoals: parsed.weeklyGoals ?? '',
    }
  } catch {
    return emptyState(anchor)
  }
}

export function usePlannerState(anchor = new Date()) {
  const weekKey = getWeekKey(anchor)
  const [state, setState] = useState<PlannerState>(() =>
    loadState(weekKey, anchor),
  )
  const [saved, setSaved] = useState(true)
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    setState(loadState(weekKey, anchor))
    setSaved(true)
  }, [weekKey, anchor])

  const persist = useCallback(
    (next: PlannerState) => {
      if (saveTimer.current) clearTimeout(saveTimer.current)
      setSaved(false)
      saveTimer.current = setTimeout(() => {
        localStorage.setItem(STORAGE_PREFIX + weekKey, JSON.stringify(next))
        setSaved(true)
      }, SAVE_DEBOUNCE_MS)
    },
    [weekKey],
  )

  const updateDay = useCallback(
    (dayKey: string, value: string) => {
      setState((prev) => {
        const next = { ...prev, days: { ...prev.days, [dayKey]: value } }
        persist(next)
        return next
      })
    },
    [persist],
  )

  const updateWeeklyGoals = useCallback(
    (value: string) => {
      setState((prev) => {
        const next = { ...prev, weeklyGoals: value }
        persist(next)
        return next
      })
    },
    [persist],
  )

  useEffect(() => {
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current)
    }
  }, [])

  return {
    weekKey,
    state,
    saved,
    updateDay,
    updateWeeklyGoals,
  }
}
