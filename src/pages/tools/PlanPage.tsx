import { profiles } from '../../data/profiles'
import { postIdeas, daysByFrequency } from '../../data/postIdeas'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { useProfile } from '../../hooks/useProfile'
import { cx } from '../../utils/text'
import PageHeader from '../../components/ui/PageHeader'
import FormField from '../../components/ui/FormField'
import CopyButton from '../../components/ui/CopyButton'
import type { Frequency, ProfileId } from '../../types'
import { button, card, container, input, optionFocus, stack } from '../../utils/styles'

const FREQUENCIES: { timesPerWeek: Frequency; label: string; text: string }[] = [
  { timesPerWeek: 2, label: '2x', text: 'Pouco tempo' },
  { timesPerWeek: 3, label: '3x', text: 'Tempo médio' },
  { timesPerWeek: 4, label: '4x', text: 'Bastante tempo' },
]

export default function PlanPage() {
  const { profileId, setProfileId, profile } = useProfile()
  const [config, setConfig] = useLocalStorage<{ timesPerWeek: Frequency; round: number }>('plan', { timesPerWeek: 3, round: 0 })

  // Cada "rodada" avança no banco de ideias, trazendo sugestões diferentes
  const plan = daysByFrequency[config.timesPerWeek].map((day, i) => {
    const idea = postIdeas[(i + config.round * config.timesPerWeek) % postIdeas.length]
    return { ...idea, day, howTo: idea.howTo(profile), caption: idea.caption(profile) }
  })

  const chooseFrequency = (timesPerWeek: Frequency) => setConfig((c) => ({ ...c, timesPerWeek }))
  const newIdeas = () => setConfig((c) => ({ ...c, round: c.round + 1 }))

  return (
    <div className={`${container()} ${stack}`}>
      <PageHeader
        emoji="🗓️"
        title="Plano da semana"
        subtitle="Nunca mais fique sem saber o que postar. Escolha quantas vezes por semana você consegue e receba um roteiro pronto."
        backTo={{ route: '/ferramentas', text: 'Ferramentas' }}
      />

      <div className={cx(card, 'grid gap-5')}>
        <FormField id="plano-perfil" label="Seu tipo de arte">
          {(helpId) => (
            <select
              id="plano-perfil"
              value={profileId ?? ''}
              onChange={(e) => setProfileId(e.target.value as ProfileId)}
              className={input}
              aria-describedby={helpId}
            >
              <option value="" disabled>Escolha uma opção</option>
              {profiles.map((p) => (
                <option key={p.id} value={p.id}>{p.emoji} {p.name}</option>
              ))}
            </select>
          )}
        </FormField>

        <fieldset className="m-0 border-0 p-0">
          <legend className="mb-2 p-0 font-bold">Quantas vezes por semana você consegue postar?</legend>
          <div className="grid grid-cols-3 gap-2">
            {FREQUENCIES.map((f) => (
              <label key={f.timesPerWeek} className={cx(
                  'flex cursor-pointer flex-col items-center rounded-base border-2 px-2 py-3 text-center [&_span]:text-[0.8125rem] [&_span]:leading-tight [&_span]:text-muted [&_strong]:text-2xl [&_strong]:leading-tight',
                  optionFocus,
                  config.timesPerWeek === f.timesPerWeek ? 'border-primary bg-primary-light' : 'border-border bg-white',
                )}>
                <input
                  type="radio"
                  name="frequencia"
                  value={f.timesPerWeek}
                  checked={config.timesPerWeek === f.timesPerWeek}
                  onChange={() => chooseFrequency(f.timesPerWeek)}
                  className="sr-only"
                />
                <strong>{f.label}</strong>
                <span>{f.text}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <p className="rounded-large bg-highlight-light px-5 py-4">
        ✏️ Troque o que estiver entre <strong>[colchetes]</strong> pelas suas informações antes de postar.
      </p>

      <ol className="grid gap-4" aria-live="polite">
        {plan.map((item) => (
          <li key={item.day + item.id} className={cx(card, 'flex flex-col gap-2 border-t-6 border-t-primary [&_p]:m-0')}>
            <p className="self-start rounded-full bg-primary px-3 py-0.5 font-extrabold text-white">{item.day}</p>
            <h2 className="m-0">
              <span aria-hidden="true">{item.emoji}</span> {item.title}
            </h2>
            <p className="text-muted">🎯 {item.goal}</p>
            <p>
              <strong>Como fazer:</strong> {item.howTo}
            </p>
            <div className="rounded-base border border-dashed border-border bg-background px-4 py-3.5">
              <p className="text-[0.8125rem] font-bold text-muted uppercase">Sugestão de legenda</p>
              <p className="break-words">{item.caption}</p>
            </div>
            <CopyButton text={item.caption} label="Copiar legenda" />
          </li>
        ))}
      </ol>

      <button type="button" className={button({ variant: 'secondary', wide: true, large: true })} onClick={newIdeas}>
        🔀 Me dá outras ideias
      </button>

      <p className="text-[0.9375rem] text-muted">
        ⏰ Dica: muita gente usa o celular à noite, depois do trabalho. Teste postar entre 18h e 21h e veja o que
        funciona melhor para o seu público.
      </p>
    </div>
  )
}
