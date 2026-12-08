import { useAppContext } from './useAppContext'
import { steps } from '../data/steps'

export function useProgress() {
  const { doneSteps, setDoneSteps } = useAppContext()

  const isDone = (id: string) => doneSteps.includes(id)
  const toggle = (id: string) =>
    setDoneSteps((current) => (current.includes(id) ? current.filter((x) => x !== id) : [...current, id]))

  const total = steps.length
  const count = steps.filter((p) => isDone(p.id)).length

  return {
    total,
    count,
    started: count > 0,
    finished: count === total,
    nextStep: steps.find((p) => !isDone(p.id)) ?? null,
    isDone,
    toggle,
  }
}
