import type { ChangeEvent } from 'react'
import { useLocalStorage } from './useLocalStorage'

/** Nomes dos campos de T cujo valor é do tipo V. */
type FieldsOfType<T, V> = { [K in keyof T]: T[K] extends V ? K : never }[keyof T]

type FieldEvent = ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>

/**
 * Formulário que se salva sozinho.
 * field('name') devolve { value, onChange } para ligar direto num <input>, <textarea> ou <select>;
 * checkbox('name') faz o mesmo para checkbox.
 */
export function useSavedForm<T extends object>(key: string, empty: T) {
  const [form, setForm] = useLocalStorage<T>(key, empty)

  const update = <K extends keyof T>(name: K, value: T[K]) =>
    setForm((current) => ({ ...current, [name]: value }))

  const field = (name: FieldsOfType<T, string>) => ({
    value: form[name] as string,
    onChange: (e: FieldEvent) => update(name, e.target.value as T[typeof name]),
  })

  const checkbox = (name: FieldsOfType<T, boolean>) => ({
    checked: form[name] as boolean,
    onChange: (e: ChangeEvent<HTMLInputElement>) => update(name, e.target.checked as T[typeof name]),
  })

  const reset = () => setForm({ ...empty })

  return { form, field, checkbox, reset }
}
