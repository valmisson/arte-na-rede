import { Link } from 'react-router'
import { steps } from '../data/steps'
import { useProgress } from '../hooks/useProgress'
import { useProfile } from '../hooks/useProfile'
import PageHeader from '../components/ui/PageHeader'
import ProgressBar from '../components/ui/ProgressBar'
import TrailStop from '../components/guide/TrailStop'
import type { StopStatus, Step } from '../types'
import { card, container, stack } from '../utils/styles'

export default function TrailPage() {
  const { count, total, finished, isDone, nextStep } = useProgress()
  const { profile, hasChosen } = useProfile()

  const statusOf = (step: Step): StopStatus =>
    isDone(step.id) ? 'done' : step.id === nextStep?.id ? 'next' : 'pending'

  return (
    <div className={`${container()} ${stack}`}>
      <PageHeader
        emoji="🧭"
        title="Trilha da divulgação"
        subtitle="Siga na ordem ou pule para o que você mais precisa. Cada passo leva poucos minutos."
      >
        <p className="flex flex-wrap items-baseline gap-1.5">
          Exemplos para:
          <strong>
            {profile.emoji} {profile.name}
          </strong>
          <Link to="/">{hasChosen ? 'trocar' : 'escolher meu tipo de arte'}</Link>
        </p>
      </PageHeader>

      <div className={card}>
        <ProgressBar value={count} total={total} />
      </div>

      {finished && (
        <p className="rounded-large bg-success-light px-5 py-4 font-bold" role="status">
          🏆 Parabéns! Você completou todos os passos. Volte quando quiser para relembrar.
        </p>
      )}

      <ol className="grid gap-5" aria-label="Passos da trilha">
        {steps.map((step, i) => (
          <TrailStop key={step.id} step={step} number={i + 1} status={statusOf(step)} />
        ))}
      </ol>
    </div>
  )
}
