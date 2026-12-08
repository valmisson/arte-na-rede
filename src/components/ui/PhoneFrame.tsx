import type { ReactNode } from 'react'

/** Desenho de um celular para a pessoa visualizar como o texto vai ficar. */
interface Props {
  caption?: string
  background?: string
  children: ReactNode
}

export default function PhoneFrame({ caption, background = '#ffffff', children }: Props) {
  return (
    <figure>
      <div className="mx-auto max-w-88 rounded-[2.25rem] bg-stone-900 p-2.5 shadow-card">
        <div className="relative min-h-56 overflow-hidden rounded-[1.75rem] px-4 pt-8 pb-5 before:absolute before:top-2.5 before:left-1/2 before:h-[0.9rem] before:w-18 before:-translate-x-1/2 before:rounded-full before:bg-stone-900" style={{ background: background }}>
          {children}
        </div>
      </div>
      {caption && <figcaption className="mt-2.5 text-center text-sm text-muted">{caption}</figcaption>}
    </figure>
  )
}
