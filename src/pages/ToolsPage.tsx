import { Link } from 'react-router'
import { tools } from '../data/navigation'
import PageHeader from '../components/ui/PageHeader'
import { clickableCard, container, stack } from '../utils/styles'
import { cx } from '../utils/text'

export default function ToolsPage() {
  return (
    <div className={`${container()} ${stack}`}>
      <PageHeader
        emoji="🧰"
        title="Ferramentas práticas"
        subtitle="Você responde algumas perguntas, a gente escreve o texto. Depois é só copiar e colar."
      />

      <ul className="grid gap-4">
        {tools.map((f) => (
          <li key={f.route}>
            <Link to={f.route} className={cx(clickableCard, 'flex items-center gap-4 p-5')}>
              <span className="grid size-14 flex-none place-items-center rounded-base bg-primary-light text-[1.75rem]" aria-hidden="true">{f.emoji}</span>
              <span className="flex flex-1 flex-col gap-1">
                <span className="text-[1.2rem] font-extrabold">{f.title}</span>
                <span className="text-muted">{f.description}</span>
              </span>
              <span className="text-2xl font-extrabold text-primary" aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="rounded-large bg-accent-light px-5 py-4">
        🔒 Tudo o que você digita fica salvo <strong>apenas no seu celular</strong>, para não perder se fechar a
        página. Nada é enviado para a internet.
      </p>
    </div>
  )
}
