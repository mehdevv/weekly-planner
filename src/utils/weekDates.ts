import { addDays, format, startOfWeek } from 'date-fns'

const WEEK_OPTS = { weekStartsOn: 0 as const }

export function getWeekSunday(anchor = new Date()): Date {
  return startOfWeek(anchor, WEEK_OPTS)
}

export function getWeekKey(anchor = new Date()): string {
  return format(getWeekSunday(anchor), 'yyyy-MM-dd')
}

export function getCurrentWeekDays(anchor = new Date()): Date[] {
  const sunday = getWeekSunday(anchor)
  return Array.from({ length: 7 }, (_, i) => addDays(sunday, i))
}

export function formatDayKey(date: Date): string {
  return format(date, 'yyyy-MM-dd')
}

export function formatDayName(date: Date): string {
  return format(date, 'EEEE').toUpperCase()
}

export function formatDayDate(date: Date): string {
  return format(date, 'MMMM d').toUpperCase()
}

export function formatWeekRange(anchor = new Date()): string {
  const days = getCurrentWeekDays(anchor)
  const start = days[0]
  const end = days[6]
  const startMonth = format(start, 'MMMM').toUpperCase()
  const endMonth = format(end, 'MMMM').toUpperCase()
  const startDay = format(start, 'd')
  const endDay = format(end, 'd')
  const year = format(end, 'yyyy')

  if (startMonth === endMonth) {
    return `${startMonth} ${startDay} – ${endDay}, ${year}`
  }

  return `${startMonth} ${startDay} – ${endMonth} ${endDay}, ${year}`
}
