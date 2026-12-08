import { useEffect, useMemo } from 'react'
import type { ReactNode } from 'react'
import { AppContext } from './AppContext'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { ProfileId } from '../types'

export function AppProvider({ children }: { children: ReactNode }) {
  const [profileId, setProfileId] = useLocalStorage<ProfileId | null>('profile', null)
  const [doneSteps, setDoneSteps] = useLocalStorage<string[]>('doneSteps', [])
  const [largeText, setLargeText] = useLocalStorage('largeText', false)

  useEffect(() => {
    document.documentElement.classList.toggle('large-text', largeText)
  }, [largeText])

  const value = useMemo(
    () => ({ profileId, setProfileId, doneSteps, setDoneSteps, largeText, setLargeText }),
    [profileId, setProfileId, doneSteps, setDoneSteps, largeText, setLargeText],
  )

  return <AppContext value={value}>{children}</AppContext>
}
