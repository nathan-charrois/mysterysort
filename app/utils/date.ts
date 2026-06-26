import {
  DATE_KEY_MIDNIGHT_SUFFIX,
  DATE_KEY_PAD_LENGTH,
  LOCAL_DATE_MONTH_OFFSET,
  MILLISECONDS_PER_DAY,
} from '~/constants'

export function toLocalDateKey(date: Date) {
  const year = date.getFullYear()
  const month = `${date.getMonth() + LOCAL_DATE_MONTH_OFFSET}`.padStart(DATE_KEY_PAD_LENGTH, '0')
  const day = `${date.getDate()}`.padStart(DATE_KEY_PAD_LENGTH, '0')

  return `${year}-${month}-${day}`
}

export function parseDateKey(dateKey: string) {
  return new Date(`${dateKey}${DATE_KEY_MIDNIGHT_SUFFIX}`)
}

export function getDaysBetween(startDateKey: string, endDateKey: string) {
  const startDate = parseDateKey(startDateKey)
  const endDate = parseDateKey(endDateKey)

  return Math.floor((endDate.getTime() - startDate.getTime()) / MILLISECONDS_PER_DAY)
}

export function formatPuzzleDate(dateKey: string) {
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(parseDateKey(dateKey))
}
