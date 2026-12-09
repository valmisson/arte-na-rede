import { ods } from '../data/ods'
import { clearSavedData } from '../hooks/useLocalStorage'
import PageHeader from '../components/ui/PageHeader'
import HighlightBox from '../components/ui/HighlightBox'
import { cx } from '../utils/text'
import { button, card, container, stack } from '../utils/styles'

const principles = [
  { emoji: '📱', text: 'Pensado primeiro para o celular, com botões grandes e letra confortável.' },
  { emoji: '🗣️', text: 'Linguagem do dia a dia, sem termos técnicos.' },
  { emoji: '🔒', text: 'Sem cadastro e sem servidor: os dados ficam só no seu aparelho.' },
  { emoji: '♿', text: 'Acessível: funciona com leitor de tela, teclado e tem opção de letra maior.' },
]

function clearData() {
  if (confirm('Apagar seu progresso e os textos que você preencheu neste aparelho?')) {
    clearSavedData()
    location.reload()
  }
}

export default function AboutPage() {
  return (
    <div className={`${container()} ${stack}`}>
      <PageHeader
        emoji="💡"
        title="Sobre o Arte na Rede"
        subtitle="Um projeto de extensão universitária para aproximar quem faz cultura das ferramentas digitais."
      />

      <section aria-labelledby="titulo-porque">
        <h2 id="titulo-porque">Por que este projeto existe</h2>
        <p>
          Muitos artistas, bandas, grupos e artesãos têm um trabalho incrível, mas pouca gente fica sabendo. Nem
          sempre é falta de talento: às vezes falta alguém explicar, com calma e sem palavras difíceis, como usar o
          celular para mostrar esse trabalho ao mundo.
        </p>
        <p>
          O <strong>Arte na Rede</strong> é um guia gratuito e aberto, que serve para qualquer pessoa, em qualquer
          cidade do Brasil.
        </p>
      </section>

      <section aria-labelledby="titulo-ods">
        <h2 id="titulo-ods">🌍 Objetivos de Desenvolvimento Sustentável (ONU)</h2>
        <p className="text-muted">Este projeto contribui com três ODS da Agenda 2030:</p>
        <ul className="grid gap-4">
          {ods.map((o) => (
            <li key={o.number} className="flex flex-wrap gap-4 rounded-large border border-l-8 border-border bg-white p-5 shadow-card"
              style={{ borderLeftColor: o.color }}>
              <div
                className={cx(
                  'grid size-14 flex-none place-items-center rounded-base text-2xl font-extrabold',
                  o.darkText ? 'text-foreground' : 'text-white',
                )}
                style={{ background: o.color }}
                aria-hidden="true"
              >
                {o.number}
              </div>
              <div className="min-w-0 flex-[1_1_12rem]">
                <h3>
                  ODS {o.number} — {o.name}
                </h3>
                <p className="text-[0.9375rem] text-muted">
                  <strong>{o.target}:</strong> {o.targetText}
                </p>
                <p>
                  <strong>Como ajudamos:</strong> {o.contribution}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="titulo-principios">
        <h2 id="titulo-principios">Como foi pensado</h2>
        <ul className="grid gap-3 *:rounded-base *:border *:border-border *:bg-white *:px-4 *:py-3">
          {principles.map((p) => (
            <li key={p.text}>
              <span aria-hidden="true">{p.emoji}</span> {p.text}
            </li>
          ))}
        </ul>
      </section>

      <HighlightBox kind="info" title="Contexto acadêmico" emoji="🎓">
        <p>
          Desenvolvido na disciplina <strong>Projeto de Extensão I</strong> do Bacharelado em Engenharia de Software,
          dentro do <strong>Programa de Ação e Difusão Cultural</strong>. Tecnologias: React, React Router e Vite,
          publicado como site estático e gratuito.
        </p>
      </HighlightBox>

      <HighlightBox kind="tip" title="Use como aplicativo" emoji="📲">
        <p>
          No navegador do celular, toque no menu (⋮ ou o botão de compartilhar) e escolha{' '}
          <strong>"Adicionar à tela inicial"</strong>. O Arte na Rede vai aparecer junto dos seus aplicativos.
        </p>
      </HighlightBox>

      <section aria-labelledby="titulo-dados" className={card}>
        <h2 id="titulo-dados">🔒 Seus dados</h2>
        <p>
          Não coletamos nenhuma informação. Seu progresso e os textos que você preenche ficam guardados apenas neste
          aparelho.
        </p>
        <button type="button" className={button({ variant: 'subtle' })} onClick={clearData}>
          🗑️ Apagar meus dados deste aparelho
        </button>
      </section>
    </div>
  )
}
