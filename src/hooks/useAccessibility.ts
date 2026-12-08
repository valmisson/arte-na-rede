import { useAppContext } from './useAppContext'

export function useAccessibility() {
  const { largeText, setLargeText } = useAppContext()
  return { largeText, toggleLargeText: () => setLargeText((v) => !v) }
}
