import { Link } from 'react-router'
import type { ReactNode } from 'react'
import type { ToolLink } from '../../types'

interface Props {
  emoji: string
  title: string
  subtitle?: string
  /** Mostra o link "← Voltar" acima do título. */
  backTo?: ToolLink
  children?: ReactNode
}

export default function PageHeader({ emoji, title, subtitle, backTo, children }: Props) {
  return (
    <header>
      {backTo && (
        <Link to={backTo.route} className="mb-2 inline-flex min-h-11 items-center gap-1.5 font-bold no-underline">
          <span aria-hidden="true">←</span> {backTo.text}
        </Link>
      )}
      <span className="mb-2 block text-5xl leading-none" aria-hidden="true">{emoji}</span>
      <h1>{title}</h1>
      {subtitle && <p className="text-lg text-muted">{subtitle}</p>}
      {children}
    </header>
  )
}
