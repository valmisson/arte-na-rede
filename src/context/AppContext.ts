import { createContext } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import type { ProfileId } from '../types'

type Setter<T> = Dispatch<SetStateAction<T>>

/** Estado compartilhado entre as telas: tipo de arte, progresso e letra maior. */
export interface AppState {
  profileId: ProfileId | null
  setProfileId: Setter<ProfileId | null>
  doneSteps: string[]
  setDoneSteps: Setter<string[]>
  largeText: boolean
  setLargeText: Setter<boolean>
}

export const AppContext = createContext<AppState | null>(null)
