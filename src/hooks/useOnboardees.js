import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage.js'
import { DEFAULT_TEMPLATE, createSeedOnboardee } from '../data/seed.js'
import { generateAccessCode } from '../utils/code.js'
import { getOffset, getStage } from '../utils/stage.js'
import { getWeightedProgress, getOverallProgress, getOverdueItems, getOverdueCount } from '../utils/progress.js'

const TEMPLATE_KEY = 'onboarding:template'
const ONBOARDEES_KEY = 'onboarding:onboardees'

function cloneTemplateToItems(template) {
  return template.map((t) => ({
    id: t.id,
    title: t.title,
    dueOffset: t.dueOffset,
    ownerTag: t.ownerTag,
    completed: false,
    completedAt: null,
    checkedBy: null,
    memo: '',
  }))
}

export function useOnboardees() {
  const [template, setTemplate] = useLocalStorage(TEMPLATE_KEY, DEFAULT_TEMPLATE)
  const [onboardees, setOnboardees] = useLocalStorage(ONBOARDEES_KEY, () => [
    createSeedOnboardee(),
  ])

  const addOnboardee = useCallback(
    ({ name, dept, role, startDate }) => {
      const code = generateAccessCode(onboardees.map((o) => o.code))
      const newOnboardee = {
        id: crypto.randomUUID(),
        code,
        name,
        dept,
        role,
        startDate,
        items: cloneTemplateToItems(template),
      }
      setOnboardees((prev) => [...prev, newOnboardee])
      return newOnboardee
    },
    [template, onboardees, setOnboardees],
  )

  const removeOnboardee = useCallback(
    (id) => {
      setOnboardees((prev) => prev.filter((o) => o.id !== id))
    },
    [setOnboardees],
  )

  const getOnboardeeByCode = useCallback(
    (code) => onboardees.find((o) => o.code === code),
    [onboardees],
  )

  const toggleItem = useCallback(
    (onboardeeId, itemId, checkedBy) => {
      setOnboardees((prev) =>
        prev.map((o) => {
          if (o.id !== onboardeeId) return o
          return {
            ...o,
            items: o.items.map((item) => {
              if (item.id !== itemId) return item
              const completed = !item.completed
              return {
                ...item,
                completed,
                completedAt: completed ? new Date().toISOString() : null,
                checkedBy: completed ? checkedBy : null,
              }
            }),
          }
        }),
      )
    },
    [setOnboardees],
  )

  const updateTemplate = useCallback(
    (newTemplate) => {
      setTemplate(newTemplate)
    },
    [setTemplate],
  )

  const resetAll = useCallback(() => {
    setTemplate(DEFAULT_TEMPLATE)
    setOnboardees([createSeedOnboardee()])
  }, [setTemplate, setOnboardees])

  const onboardeesWithDerived = onboardees.map((o) => {
    const offset = getOffset(o.startDate)
    const stage = getStage(offset)
    return {
      ...o,
      offset,
      stage,
      weightedProgress: getWeightedProgress(o.items, offset),
      overallProgress: getOverallProgress(o.items),
      overdueItems: getOverdueItems(o.items, offset),
      overdueCount: getOverdueCount(o.items, offset),
    }
  })

  return {
    template,
    onboardees: onboardeesWithDerived,
    addOnboardee,
    removeOnboardee,
    getOnboardeeByCode,
    toggleItem,
    updateTemplate,
    resetAll,
  }
}
