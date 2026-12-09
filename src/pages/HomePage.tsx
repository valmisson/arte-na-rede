import { Link } from 'react-router'
import { steps } from '../data/steps'
import { useProgress } from '../hooks/useProgress'
import { useProfile } from '../hooks/useProfile'
import ProfileSelector from '../components/ProfileSelector'
import ProgressBar from '../components/ui/ProgressBar'
import { button, container, stack, badge } from '../utils/styles'

const promises = [
  { emoji: '💸', title: 'De graça', text: 'Tudo aqui é gratuito, sem anúncio e sem pegadinha.' },
  { emoji: '🔒', title: 'Sem cadastro', text: 'Não pedimos e-mail nem senha. Seu progresso fica guardado só no seu celular.' },
  { emoji: '🗣️', title: 'Sem palavras difíceis', text: 'Explicamos como uma amiga explicaria, com exemplos de verdade.' },
]

export default function HomePage() {
  const { count, total, started, finished, nextStep } = useProgress()
  const { hasChosen } = useProfile()
  const nextNumber = nextStep ? steps.indexOf(nextStep) + 1 : 0

  return (
    <div>
      <section className="bg-primary-light bg-[radial-gradient(circle_at_90%_10%,var(--color-highlight-light)_0,transparent_40%),radial-gradient(circle_at_0%_100%,var(--color-accent-light)_0,transparent_45%)] pt-4">
        <div className={`${container()} py-10! [&_h1]:mt-3`}>
          <p className={badge}>Para quem faz música, artesanato, teatro e arte</p>
          <h1>
            Sua arte merece ser vista <span aria-hidden="true">🌟</span>
          </h1>
          <p className="max-w-136 text-[1.2rem]">
            Um guia simples, passo a passo, para divulgar seu trabalho na internet usando só o celular.
          </p>
        </div>
      </section>

      <div className={`${container()} ${stack}`}>
        {/* Quem já começou vê direto de onde parou */}
        {started && (
          <section className="grid gap-4 rounded-large border border-primary bg-surface p-5 shadow-card [&_h2]:m-0" aria-labelledby="titulo-continuar">
            <h2 id="titulo-continuar">{finished ? 'Trilha completa! 🏆' : 'Que bom ver você de volta! 👋'}</h2>
            <ProgressBar value={count} total={total} />
            {nextStep ? (
              <Link to={`/trilha/${nextStep.id}`} className={button({ wide: true, large: true })}>
                Continuar: Passo {nextNumber} — {nextStep.title} →
              </Link>
            ) : (
              <Link to="/ferramentas" className={button({ wide: true })}>
                🧰 Usar as ferramentas
              </Link>
            )}
          </section>
        )}

        <section aria-labelledby="titulo-perfil">
          <h2 id="titulo-perfil">
            <span className="mr-1 inline-grid size-8 place-items-center rounded-full bg-primary align-middle text-base text-white" aria-hidden="true">1</span> Que tipo de arte você faz?
          </h2>
          <p className="text-muted">Assim mostramos exemplos parecidos com o seu trabalho. Dá para trocar quando quiser.</p>
          <ProfileSelector />
        </section>

        <section aria-labelledby="titulo-caminhos">
          <h2 id="titulo-caminhos">
            <span className="mr-1 inline-grid size-8 place-items-center rounded-full bg-primary align-middle text-base text-white" aria-hidden="true">2</span> Escolha por onde começar
          </h2>
          <div className="grid gap-4 min-[600px]:grid-cols-2">
            <Link to="/trilha" className="flex flex-col gap-1.5 rounded-large border-2 border-primary bg-primary p-6 text-white no-underline shadow-card transition-[transform,border-color,background-color] duration-150 hover:-translate-y-[3px] hover:border-primary-dark hover:bg-primary-dark">
              <span className="text-[2.5rem] leading-none" aria-hidden="true">🧭</span>
              <span className="text-xl font-extrabold">Aprender passo a passo</span>
              <span className="flex-1 opacity-90">
                {total} passos curtos, com exemplos. Ideal se você está começando do zero.
              </span>
              <span className="font-extrabold">{hasChosen ? 'Começar a trilha →' : 'Ver a trilha →'}</span>
            </Link>
            <Link to="/ferramentas" className="flex flex-col gap-1.5 p-6 rounded-large border-2 no-underline shadow-card transition-[transform,border-color] duration-150 hover:-translate-y-[3px] hover:border-primary border-border bg-white text-foreground">
              <span className="text-[2.5rem] leading-none" aria-hidden="true">🧰</span>
              <span className="text-xl font-extrabold">Criar textos prontos</span>
              <span className="flex-1 opacity-90">Bio do perfil, convite de evento e ideias de postagem, prontos para copiar.</span>
              <span className="font-extrabold text-primary-dark">Abrir ferramentas →</span>
            </Link>
          </div>
        </section>

        <section aria-label="Por que usar o Arte na Rede">
          <ul className="grid gap-4">
            {promises.map((g) => (
              <li key={g.title} className="flex items-start gap-4 [&_h3]:mb-0.5">
                <span className="grid size-12 flex-none place-items-center rounded-base border border-border bg-white text-2xl" aria-hidden="true">{g.emoji}</span>
                <div>
                  <h3>{g.title}</h3>
                  <p className="text-muted">{g.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
