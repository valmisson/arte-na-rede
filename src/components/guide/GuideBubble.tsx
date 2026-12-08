import type { ReactNode } from 'react'

/** A "guia" Cora conversa com a pessoa, como alguém explicando ao lado. */
export default function GuideBubble({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex items-start gap-3">
      <div className="grid size-13 flex-none place-items-center rounded-full bg-accent-light text-[1.75rem]" aria-hidden="true">🧑🏽‍🎨</div>
      <div className="relative flex-1 rounded-large rounded-tl-sm bg-accent px-5 py-4 text-white">
        <p className="mb-1 text-[0.8125rem] opacity-85">Cora, sua guia, explica:</p>
        <h2 className="mb-1.5 text-[1.15rem]">{title}</h2>
        <p>{children}</p>
      </div>
    </section>
  )
}
