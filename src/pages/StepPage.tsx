import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { steps, findStep } from '../data/steps'
import { useProgress } from '../hooks/useProgress'
import GuideBubble from '../components/guide/GuideBubble'
import HowToList from '../components/guide/HowToList'
import RealExample from '../components/guide/RealExample'
import Celebration from '../components/guide/Celebration'
import HighlightBox from '../components/ui/HighlightBox'
import { cx } from '../utils/text'
import type { Step } from '../types'
import { button, container, stack } from '../utils/styles'

export default function StepPage() {
  const { id } = useParams()
  const { total, isDone, toggle, finished, nextStep } = useProgress()
  const [celebrating, setCelebrating] = useState(false)

  const step = findStep(id)
  if (!step) return null // não acontece: o loader da rota redireciona passos inexistentes

  const index = steps.indexOf(step)
  const previous: Step | undefined = steps[index - 1]
  const next: Step | undefined = steps[index + 1]
  const done = isDone(step.id)

  // Depois de concluir, sugere o próximo passo ainda não feito (ou o seguinte na ordem)
  const suggestion = nextStep ?? next ?? null

  function markAsDone() {
    if (!step) return
    toggle(step.id)
    setCelebrating(!done)
  }

  return (
    <article className={`${container()} ${stack}`}>
      <header>
        <Link to="/trilha" className="inline-flex min-h-11 items-center gap-1.5 font-bold no-underline">
          <span aria-hidden="true">←</span> Ver todos os passos
        </Link>
        <div className="mt-2 mb-4 flex gap-1.5" aria-hidden="true">
          {steps.map((p, i) => (
            <span
              key={p.id}
              className={cx(
                'h-[0.45rem] flex-1 rounded-full',
                i === index ? 'bg-primary' : isDone(p.id) ? 'bg-success' : 'bg-border',
              )}
            />
          ))}
        </div>
        <p className="mb-1 font-bold text-primary-dark">
          Passo {index + 1} de {total} · ⏱️ {step.duration}
        </p>
        <h1>
          <span aria-hidden="true">{step.emoji}</span> {step.title}
        </h1>
        <p className="text-[1.15rem] text-muted">{step.summary}</p>
      </header>

      <GuideBubble title="Por que isso importa?">{step.why}</GuideBubble>

      <section aria-labelledby="titulo-como">
        <h2 id="titulo-como">👣 Como fazer</h2>
        <HowToList items={step.howTo} />
      </section>

      <section aria-labelledby="titulo-exemplo">
        <h2 id="titulo-exemplo">👀 {step.exampleTitle}</h2>
        <RealExample examples={step.examples} />
      </section>

      <HighlightBox kind="tip" title="Dica de ouro" emoji="💡">
        <p>{step.tip}</p>
      </HighlightBox>

      <HighlightBox kind="warning" title="Evite estes erros" emoji="🚫">
        <ul>
          {step.avoid.map((mistake) => (
            <li key={mistake}>{mistake}</li>
          ))}
        </ul>
      </HighlightBox>

      {step.tool && (
        <Link to={step.tool.route} className={button({ variant: 'secondary', wide: true })}>
          🧰 {step.tool.text}
        </Link>
      )}

      <section className="pt-2" aria-label="Concluir passo">
        {celebrating ? (
          <Celebration
            next={suggestion}
            nextNumber={suggestion ? steps.indexOf(suggestion) + 1 : 0}
            finishedAll={finished}
          />
        ) : (
          <button
            type="button"
            className={button({ wide: true, large: true, variant: done ? 'success' : 'primary' })}
            aria-pressed={done}
            onClick={markAsDone}
          >
            {done ? '✅ Passo concluído — tocar para desmarcar' : '🙌 Pronto, já fiz este passo!'}
          </button>
        )}
      </section>

      <nav className="flex flex-wrap gap-3" aria-label="Navegar entre os passos">
        {previous && (
          <Link to={`/trilha/${previous.id}`} className={button({ variant: 'subtle' })}>
            ← Passo anterior
          </Link>
        )}
        {next && (
          <Link to={`/trilha/${next.id}`} className={button({ variant: 'subtle', className: 'ml-auto' })}>
            Próximo passo →
          </Link>
        )}
      </nav>
    </article>
  )
}
