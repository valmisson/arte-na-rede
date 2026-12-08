import type { ReactNode } from 'react'
import { cx } from '../../utils/text'

interface Props {
  /** tip (amarelo) | warning (vermelho) | info (roxo) */
  kind?: 'tip' | 'warning' | 'info'
  title: string
  emoji?: string
  children: ReactNode
}

const colors = {
  tip: 'border-amber-600 bg-highlight-light',
  warning: 'border-danger bg-danger-light',
  info: 'border-accent bg-accent-light',
}

export default function HighlightBox({ kind = 'tip', title, emoji = '💡', children }: Props) {
  return (
    <aside className={cx('rounded-large border-l-6 p-5', colors[kind])}>
      <h2 className="mb-2 text-lg">
        <span aria-hidden="true">{emoji}</span> {title}
      </h2>
      <div className="[&_ul]:grid [&_ul]:list-disc [&_ul]:gap-1.5 [&_ul]:pl-5">{children}</div>
    </aside>
  )
}
