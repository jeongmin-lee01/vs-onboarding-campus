import { differenceInCalendarDays, parseISO } from 'date-fns'

export const STAGES = ['PRE', 'DAY1', 'WEEK1', 'MONTH1', 'DAY90', 'DONE']

export const STAGE_LABELS = {
  PRE: '입사 전',
  DAY1: '첫날',
  WEEK1: '첫 주',
  MONTH1: '첫 달',
  DAY90: '90일',
  DONE: '온보딩 종료',
}

export function getOffset(startDate, today = new Date()) {
  return differenceInCalendarDays(today, parseISO(startDate))
}

export function getStage(offset) {
  if (offset <= -1) return 'PRE'
  if (offset === 0) return 'DAY1'
  if (offset >= 1 && offset <= 7) return 'WEEK1'
  if (offset >= 8 && offset <= 30) return 'MONTH1'
  if (offset >= 31 && offset <= 90) return 'DAY90'
  return 'DONE'
}

export function isOverdue(item, offset) {
  return item.dueOffset < offset && !item.completed
}

export function getOverdueDays(item, offset) {
  return offset - item.dueOffset
}
