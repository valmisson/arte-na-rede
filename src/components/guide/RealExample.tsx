import { useState } from 'react'
import { profiles } from '../../data/profiles'
import { useProfile } from '../../hooks/useProfile'
import { formatAsWhatsApp } from '../../utils/text'
import PhoneFrame from '../ui/PhoneFrame'
import CopyButton from '../ui/CopyButton'
import type { ProfileId } from '../../types'

export default function RealExample({ examples }: { examples: Record<ProfileId, string> }) {
  // Começa no tipo de arte da pessoa, mas ela pode espiar os outros
  const { profile } = useProfile()
  const [selected, setSelected] = useState<ProfileId>(profile.id)
  const text = examples[selected]

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Ver exemplo de outro tipo de arte">
        {profiles.map((p) => (
          <button
            key={p.id}
            type="button"
            className="min-h-11 cursor-pointer rounded-full border-2 border-border bg-white px-3.5 py-1.5 text-[0.9rem] font-semibold text-foreground aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-white"
            aria-pressed={selected === p.id}
            onClick={() => setSelected(p.id)}
          >
            <span aria-hidden="true">{p.emoji}</span> {p.shortName}
          </button>
        ))}
      </div>

      <PhoneFrame background="#efeae2" caption="Exemplo fictício — adapte para o seu jeito">
        {/* conteúdo escapado por formatAsWhatsApp antes de virar HTML */}
        <p
          className="rounded-base rounded-tl-sm bg-white px-4 py-3.5 leading-normal whitespace-pre-line shadow-[0_1px_1px_rgb(0_0_0/10%)]"
          aria-live="polite"
          dangerouslySetInnerHTML={{ __html: formatAsWhatsApp(text) }}
        />
      </PhoneFrame>

      <CopyButton text={text} label="Copiar este exemplo" />
    </div>
  )
}
