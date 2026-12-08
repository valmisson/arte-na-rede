import { useContext } from 'react'
import { AppContext } from '../context/AppContext'

/** Lê o estado global; avisa cedo se alguém esquecer o <AppProvider>. */
export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useAppContext precisa estar dentro de <AppProvider>')
  return context
}
