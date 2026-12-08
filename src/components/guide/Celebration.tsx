import { Link } from 'react-router'
import type { Step } from '../../types'
import { button } from '../../utils/styles'

const confetti = ['🎉', '⭐', '🎶', '✨', '🎨', '💛', '🎭', '🧶']
const largeButton = button({ wide: true, large: true })

interface Props {
  next: Step | null
  nextNumber: number
  finishedAll: boolean
}

export default function Celebration({ next, nextNumber, finishedAll }: Props) {
  return (
    <div className="relative animate-pop overflow-hidden rounded-large border-2 border-success bg-success-light px-5 py-6 text-center" role="status">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {confetti.map((c, i) => (
          <span
            key={i}
            className="absolute -top-8 animate-fall text-[1.4rem]"
            style={{ left: `${i * 12 + 4}%`, animationDelay: `${i * 0.12}s` }}
          >
            {c}
          </span>
        ))}
      </div>

      {finishedAll ? (
        <>
          <p className="mb-2 text-[3.5rem] leading-none" aria-hidden="true">🏆</p>
          <h2>Você completou a trilha toda!</h2>
          <p>Agora sua arte está pronta para ser vista. Use as ferramentas sempre que precisar de um texto novo.</p>
          <Link to="/ferramentas" className={largeButton}>
            🧰 Ir para as ferramentas
          </Link>
        </>
      ) : (
        <>
          <p className="mb-2 text-[3.5rem] leading-none" aria-hidden="true">🙌</p>
          <h2>Mandou bem!</h2>
          <p>Mais um passo dado. Cada pequena ação deixa seu trabalho mais fácil de encontrar.</p>
          {next ? (
            <Link to={`/trilha/${next.id}`} className={largeButton}>
              Ir para o passo {nextNumber}: {next.title} →
            </Link>
          ) : (
            <Link to="/trilha" className={largeButton}>
              Ver os passos que faltam →
            </Link>
          )}
        </>
      )}
    </div>
  )
}
