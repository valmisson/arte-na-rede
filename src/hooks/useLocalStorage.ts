import { useEffect, useState } from 'react'

const PREFIX = 'arteNaRede:'

function read<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(PREFIX + key)
    if (saved === null) return structuredClone(fallback)
    const value = JSON.parse(saved) as T
    const isObject = fallback !== null && typeof fallback === 'object' && !Array.isArray(fallback)
    // Mescla com o padrão para aceitar campos novos em versões futuras
    return isObject ? ({ ...fallback, ...value } as T) : value
  } catch {
    return structuredClone(fallback)
  }
}

/**
 * Igual ao useState, mas o valor fica salvo no navegador (localStorage).
 * Nenhum dado sai do aparelho da pessoa.
 */
export function useLocalStorage<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => read(key, fallback))

  useEffect(() => {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value))
    } catch {
      /* navegação privada ou armazenamento cheio: segue funcionando sem salvar */
    }
  }, [key, value])

  return [value, setValue] as const
}

export function clearSavedData() {
  Object.keys(localStorage)
    .filter((key) => key.startsWith(PREFIX))
    .forEach((key) => localStorage.removeItem(key))
}
