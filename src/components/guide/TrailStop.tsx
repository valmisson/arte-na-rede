import { Link } from 'react-router'
import { cx } from '../../utils/text'
import type { StopStatus, Step } from '../../types'

const labels: Record<StopStatus, string> = { done: 'Concluído', next: 'Comece por aqui', pending: 'A fazer' }

interface Props {
  step: Step
  number: number
  status: StopStatus
}

const styles: Record<StopStatus, { line: string; marker: string; card: string; badge: string }> = {
  done: {
    line: 'not-last:before:border-solid not-last:before:border-success',
    marker: 'border-success bg-success text-white',
    card: 'border-border bg-[#f6fdf8]',
    badge: 'bg-success-light text-success',
  },
  next: {
    line: 'not-last:before:border-dashed not-last:before:border-border',
    marker: 'animate-glow border-primary bg-primary text-white',
    card: 'border-primary bg-white',
    badge: 'bg-primary text-white',
  },
  pending: {
    line: 'not-last:before:border-dashed not-last:before:border-border',
    marker: 'border-border bg-white text-muted',
    card: 'border-border bg-white',
    badge: 'bg-border',
  },
}

export default function TrailStop({ step, number, status }: Props) {
  const e = styles[status]

  return (
    <li
      className={cx(
        'relative grid grid-cols-[3rem_1fr] gap-3',
        'not-last:before:absolute not-last:before:top-12 not-last:before:-bottom-5 not-last:before:left-[calc(1.5rem-2px)] not-last:before:border-l-4',
        e.line,
      )}
    >
      <div className={cx('z-1 grid size-12 place-items-center rounded-full border-3 text-[1.2rem] font-extrabold', e.marker)} aria-hidden="true">
        {status === 'done' ? '✓' : number}
      </div>
      <Link to={`/trilha/${step.id}`} className={cx(
          'flex flex-col gap-1 rounded-large border-2 px-5 py-4 text-foreground no-underline shadow-card transition-[transform,border-color] duration-150 hover:-translate-y-0.5 hover:border-primary',
          e.card,
        )}>
        <span className={cx('self-start rounded-full px-2.5 py-0.5 text-xs font-bold tracking-wide uppercase', e.badge)}>{labels[status]}</span>
        <span className="text-lg leading-snug font-extrabold">
          <span aria-hidden="true">{step.emoji}</span> Passo {number}: {step.title}
        </span>
        <span className="text-muted">{step.summary}</span>
        <span className="flex justify-between text-sm text-muted">
          <span>⏱️ {step.duration}</span>
          <span className="text-xl font-extrabold text-primary" aria-hidden="true">→</span>
        </span>
      </Link>
    </li>
  )
}
