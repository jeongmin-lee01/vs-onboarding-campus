import { isOverdue } from './stage.js'

export function getWeightedProgress(items, offset) {
  const due = items.filter((item) => item.dueOffset <= offset)
  if (due.length === 0) return 0
  const done = due.filter((item) => item.completed).length
  return Math.round((done / due.length) * 100)
}

export function getOverallProgress(items) {
  if (items.length === 0) return 0
  const done = items.filter((item) => item.completed).length
  return Math.round((done / items.length) * 100)
}

export function getOverdueItems(items, offset) {
  return items.filter((item) => isOverdue(item, offset))
}

export function getOverdueCount(items, offset) {
  return getOverdueItems(items, offset).length
}
