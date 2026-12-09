/** Tipos do domínio do Arte na Rede. */
import type { Params } from 'react-router'

export type ProfileId = 'music' | 'crafts' | 'theater' | 'visual'

/** Palavras usadas para adaptar textos ao tipo de arte. */
export interface ProfileVocab {
  work: string
  whatYouDo: string
  workspace: string
  showcase: string
  next: string
  nextEvent: string
}

/** Campos do criador de bio (também usados como exemplo). */
export interface BioData {
  name: string
  whatYouDo: string
  city: string
  highlight: string
  callToAction: string
}

/** Campos de texto do convite de evento (também usados como exemplo). */
export interface EventData {
  name: string
  description: string
  place: string
  price: string
  contact: string
  city: string
}

export interface Profile {
  id: ProfileId
  emoji: string
  name: string
  shortName: string
  description: string
  category: string
  hashtags: string[]
  vocab: ProfileVocab
  bioExample: BioData
  eventExample: EventData
}

export interface HowToStep {
  emoji: string
  title: string
  text: string
}

export interface ToolLink {
  route: string
  text: string
}

export interface Step {
  id: string
  emoji: string
  title: string
  summary: string
  duration: string
  why: string
  howTo: HowToStep[]
  exampleTitle: string
  /** Um exemplo para cada tipo de arte. */
  examples: Record<ProfileId, string>
  tip: string
  avoid: string[]
  tool?: ToolLink
}

export type StopStatus = 'done' | 'next' | 'pending'

export interface PostIdea {
  id: string
  emoji: string
  title: string
  goal: string
  howTo: (profile: Profile) => string
  caption: (profile: Profile) => string
}

/** Quantas vezes por semana a pessoa consegue postar. */
export type Frequency = 2 | 3 | 4

export interface Ods {
  number: number
  color: string
  darkText?: boolean
  name: string
  target: string
  targetText: string
  contribution: string
}

export interface NavItem {
  route: string
  label: string
  emoji: string
}

export interface Tool {
  route: string
  emoji: string
  title: string
  description: string
}

/** Dados extras de cada rota (ver routes/index.tsx). */
export interface RouteHandle {
  title: string | ((params: Params) => string | undefined)
}
