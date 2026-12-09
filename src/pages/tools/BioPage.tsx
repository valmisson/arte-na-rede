import { useRef, useState } from 'react'
import { useProfile } from '../../hooks/useProfile'
import { useSavedForm } from '../../hooks/useSavedForm'
import { countCharacters, cx } from '../../utils/text'
import PageHeader from '../../components/ui/PageHeader'
import FormField from '../../components/ui/FormField'
import CopyButton from '../../components/ui/CopyButton'
import ProfilePreview from '../../components/tools/ProfilePreview'
import type { BioData } from '../../types'
import { button, card, container, input, toolLayout, stack, toolPreview } from '../../utils/styles'

const INSTAGRAM_LIMIT = 150
const EMPTY: BioData = { name: '', whatYouDo: '', city: '', highlight: '', callToAction: '' }
const CALLS_TO_ACTION = [
  'Encomendas pelo WhatsApp 👇',
  'Contrate para seu evento 👇',
  'Agenda e contato no link 👇',
  'Peça o seu pelo link 👇',
  'Ouça no link abaixo 👇',
]

export default function BioPage() {
  const { profile } = useProfile()
  const { form, field, reset } = useSavedForm('bioForm', EMPTY)
  const [chosen, setChosen] = useState(0)
  const previewRef = useRef<HTMLDivElement>(null)

  function previewVersion(index: number) {
    setChosen(index)
    previewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }

  // Campo vazio? Usa o exemplo do perfil — assim a prévia nunca fica em branco.
  const example = profile.bioExample
  const value = (name: keyof BioData) => form[name].trim() || example[name]

  const [o, c, d, ch] = (['whatYouDo', 'city', 'highlight', 'callToAction'] as const).map(value)
  const e = profile.emoji
  const versions = [
    { title: 'Organizada', text: `${e} ${o}\n📍 ${c}\n✨ ${d}\n${ch}` },
    { title: 'Curtinha', text: `${o} em ${c} 💛\n${ch}` },
    { title: 'Com personalidade', text: `${d} ✨\n${e} ${o} | ${c}\n${ch}` },
  ].map((v) => ({ ...v, length: countCharacters(v.text) }))

  return (
    <div className={`${container(true)} ${stack}`}>
      <PageHeader
        emoji="✍️"
        title="Criador de bio"
        subtitle="Bio é aquela frase curtinha que aparece embaixo do seu nome no perfil. Responda abaixo e veja a prévia mudar na hora."
        backTo={{ route: '/ferramentas', text: 'Ferramentas' }}
      />

      <div className={toolLayout}>
        <form className={cx(card, 'grid gap-5')} onSubmit={(ev) => ev.preventDefault()}>
          <p className="text-muted">💡 Deixou algum campo em branco? Mostramos um exemplo no lugar — é só trocar pelo seu.</p>

          <FormField id="bio-nome" label="Seu nome artístico (ou da banda / ateliê)">
            {(helpId) => (
              <input id="bio-nome" {...field('name')} className={input} placeholder={`Ex.: ${example.name}`} aria-describedby={helpId} autoComplete="off" />
            )}
          </FormField>

          <FormField id="bio-faz" label="O que você faz?" help="Em poucas palavras, como você explicaria para um vizinho.">
            {(helpId) => (
              <input id="bio-faz" {...field('whatYouDo')} className={input} placeholder={`Ex.: ${example.whatYouDo}`} aria-describedby={helpId} />
            )}
          </FormField>

          <FormField id="bio-cidade" label="Sua cidade">
            {(helpId) => (
              <input id="bio-cidade" {...field('city')} className={input} placeholder={`Ex.: ${example.city}`} aria-describedby={helpId} />
            )}
          </FormField>

          <FormField id="bio-diferencial" label="O que tem de especial no seu trabalho?" help="Ex.: feito à mão, músicas próprias, entrega para todo o Brasil…">
            {(helpId) => (
              <input id="bio-diferencial" {...field('highlight')} className={input} placeholder={`Ex.: ${example.highlight}`} aria-describedby={helpId} />
            )}
          </FormField>

          <FormField id="bio-chamada" label="O que a pessoa deve fazer depois de ler?">
            {(helpId) => (
              <select id="bio-chamada" {...field('callToAction')} className={input} aria-describedby={helpId}>
                <option value="">Escolha uma opção</option>
                {CALLS_TO_ACTION.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            )}
          </FormField>

          <button type="button" className={button({ variant: 'subtle' })} onClick={reset}>
            🧹 Limpar e começar de novo
          </button>
        </form>

        <div ref={previewRef} className={`${toolPreview} flex flex-col gap-4`}>
          <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Escolher versão da bio na prévia">
            {versions.map((v, i) => (
              <button
                key={v.title}
                type="button"
                className="min-h-11 cursor-pointer rounded-full border-2 border-border bg-white px-3.5 py-1.5 text-sm font-semibold text-foreground aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-white"
                aria-pressed={chosen === i}
                onClick={() => setChosen(i)}
              >
                {v.title}
              </button>
            ))}
          </div>
          <ProfilePreview name={value('name')} category={profile.category} bio={versions[chosen].text} emoji={profile.emoji} />
        </div>
      </div>

      <section aria-labelledby="titulo-versoes">
        <h2 id="titulo-versoes">Escolha sua versão favorita</h2>
        <p className="text-muted">Toque em "Ver no celular" para mudar a prévia. Depois copie e cole no campo "Bio" do seu perfil.</p>
        <ul className="grid gap-4 tool:grid-cols-3">
          {versions.map((v, i) => (
            <li key={v.title} className={cx(
                'flex flex-col gap-3 rounded-large bg-surface p-5 shadow-card [&_h3]:m-0',
                chosen === i ? 'border-2 border-primary' : 'border border-border',
              )}>
              <h3>{v.title}</h3>
              <p className="m-0 flex-1 rounded-base bg-background p-3 break-words whitespace-pre-line">{v.text}</p>
              <p className={cx('m-0 text-sm', v.length > INSTAGRAM_LIMIT ? 'font-bold text-danger' : 'text-muted')}>
                {v.length} de {INSTAGRAM_LIMIT} letras
                {v.length > INSTAGRAM_LIMIT && ' — ficou grande, tente encurtar um campo'}
              </p>
              <button type="button" className={button({ variant: 'secondary', wide: true })} aria-pressed={chosen === i} onClick={() => previewVersion(i)}>
                📱 {chosen === i ? 'Aparecendo no celular' : 'Ver no celular'}
              </button>
              <CopyButton text={v.text} label="Copiar esta bio" />
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
