import type { ReactNode } from 'react'

/**
 * Rótulo + texto de ajuda + campo.
 * children é uma função que recebe o id da ajuda (para aria-describedby).
 */
interface Props {
  id: string
  label: string
  help?: string
  children: (helpId: string | undefined) => ReactNode
}

export default function FormField({ id, label, help, children }: Props) {
  const helpId = help ? `${id}-ajuda` : undefined

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-bold">
        {label}
      </label>
      {help && (
        <p id={helpId} className="text-sm text-muted">
          {help}
        </p>
      )}
      {children(helpId)}
    </div>
  )
}
