import { useProfile } from '../../hooks/useProfile'
import { useSavedForm } from '../../hooks/useSavedForm'
import { cx, longDate, friendlyTime, joinLines, whatsAppLink, toHashtag } from '../../utils/text'
import PageHeader from '../../components/ui/PageHeader'
import FormField from '../../components/ui/FormField'
import CopyButton from '../../components/ui/CopyButton'
import WhatsAppPreview from '../../components/tools/WhatsAppPreview'
import type { EventData } from '../../types'
import { button, card, container, input, toolLayout, stack, toolPreview } from '../../utils/styles'

type InviteForm = EventData & { date: string; time: string; free: boolean }

const EMPTY: InviteForm = { name: '', description: '', date: '', time: '', place: '', free: false, price: '', contact: '', city: '' }

// Data de exemplo: o próximo sábado, para a prévia sempre fazer sentido
function nextSaturday() {
  const d = new Date()
  d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7 || 7))
  const twoDigits = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${twoDigits(d.getMonth() + 1)}-${twoDigits(d.getDate())}` // data local, sem fuso UTC
}

export default function InvitePage() {
  const { profile } = useProfile()
  const { form, field, checkbox, reset } = useSavedForm('inviteForm', EMPTY)
  const example = profile.eventExample
  const value = (name: keyof EventData) => form[name].trim() || example[name]

  const free = form.free || (!form.price.trim() && !example.price)
  const event = {
    name: value('name'),
    description: value('description'),
    when: `${longDate(form.date || nextSaturday())}, às ${friendlyTime(form.time || '19:00')}`,
    place: value('place'),
    admission: free ? 'Entrada gratuita' : value('price'),
    contact: value('contact'),
    hashtags: [...profile.hashtags, toHashtag(value('city')), 'agendacultural']
      .filter(Boolean)
      .map((h) => `#${h}`)
      .join(' '),
  }

  const whatsAppMessage = joinLines([
    `🎉 *${event.name}*`,
    event.description,
    '',
    `📅 ${event.when}`,
    `📍 ${event.place}`,
    `🎟️ ${event.admission}`,
    event.contact && `📲 Informações: ${event.contact}`,
    '',
    'Chama quem você gosta e vem com a gente! 💛',
  ])

  const instagramCaption = joinLines([
    `✨ ${event.name} ✨`,
    '',
    event.description,
    '',
    `📅 ${event.when}`,
    `📍 ${event.place}`,
    `🎟️ ${event.admission}`,
    '',
    'Salve este post para não esquecer e marque aqui quem vai com você! 👇',
    '',
    event.hashtags,
  ])

  return (
    <div className={`${container(true)} ${stack}`}>
      <PageHeader
        emoji="🎉"
        title="Convite de evento"
        subtitle="Preencha os dados do seu show, feira, apresentação ou exposição. O convite fica pronto do lado — para WhatsApp e Instagram."
        backTo={{ route: '/ferramentas', text: 'Ferramentas' }}
      />

      <div className={toolLayout}>
        <form className={cx(card, 'grid gap-5')} onSubmit={(ev) => ev.preventDefault()}>
          <p className="text-muted">💡 Campos em branco aparecem com um exemplo na prévia. Troque pelos seus dados.</p>

          <FormField id="ev-nome" label="Nome do evento">
            {(helpId) => (
              <input id="ev-nome" {...field('name')} className={input} placeholder={`Ex.: ${example.name}`} aria-describedby={helpId} />
            )}
          </FormField>

          <FormField id="ev-desc" label="Conte em uma frase como vai ser" help="O que a pessoa vai ver, ouvir ou encontrar lá?">
            {(helpId) => (
              <textarea id="ev-desc" {...field('description')} className={`${input} min-h-24 resize-y`} rows={3} placeholder={`Ex.: ${example.description}`} aria-describedby={helpId} />
            )}
          </FormField>

          <div className="grid grid-cols-2 gap-3 *:min-w-0">
            <FormField id="ev-data" label="Dia">
              {(helpId) => <input id="ev-data" {...field('date')} type="date" className={input} aria-describedby={helpId} />}
            </FormField>
            <FormField id="ev-hora" label="Horário">
              {(helpId) => <input id="ev-hora" {...field('time')} type="time" className={input} aria-describedby={helpId} />}
            </FormField>
          </div>

          <FormField id="ev-local" label="Onde vai ser?" help="Coloque o nome do lugar e o endereço.">
            {(helpId) => (
              <input id="ev-local" {...field('place')} className={input} placeholder={`Ex.: ${example.place}`} aria-describedby={helpId} />
            )}
          </FormField>

          <label className="flex min-h-12 cursor-pointer items-center gap-3 font-bold [&_input]:size-[1.6rem] [&_input]:accent-primary">
            <input type="checkbox" {...checkbox('free')} />
            <span>A entrada é gratuita</span>
          </label>

          {!form.free && (
            <FormField id="ev-valor" label="Quanto custa?">
              {(helpId) => (
                <input id="ev-valor" {...field('price')} className={input} placeholder="Ex.: R$ 20 antecipado / R$ 30 na hora" aria-describedby={helpId} />
              )}
            </FormField>
          )}

          <FormField id="ev-contato" label="Contato para reservas ou dúvidas">
            {(helpId) => (
              <input id="ev-contato" {...field('contact')} className={input} inputMode="tel" placeholder={`Ex.: ${example.contact}`} aria-describedby={helpId} />
            )}
          </FormField>

          <FormField id="ev-cidade" label="Cidade" help="Usamos para criar a hashtag da sua cidade no Instagram.">
            {(helpId) => (
              <input id="ev-cidade" {...field('city')} className={input} placeholder={`Ex.: ${example.city}`} aria-describedby={helpId} />
            )}
          </FormField>

          <button type="button" className={button({ variant: 'subtle' })} onClick={reset}>
            🧹 Limpar e começar de novo
          </button>
        </form>

        <div className={`${toolPreview} ${stack}`}>
          <section className="flex flex-col gap-4 *:min-w-0 [&_h2]:m-0" aria-labelledby="titulo-whats">
            <h2 id="titulo-whats">💬 Mensagem para o WhatsApp</h2>
            <WhatsAppPreview text={whatsAppMessage} />
            <a href={whatsAppLink(whatsAppMessage)} target="_blank" rel="noopener" className={button({ variant: 'whatsapp', wide: true, large: true })}>
              📲 Enviar pelo WhatsApp
            </a>
            <CopyButton text={whatsAppMessage} label="Copiar mensagem" />
          </section>

          <section className="flex flex-col gap-4 *:min-w-0 [&_h2]:m-0" aria-labelledby="titulo-insta">
            <h2 id="titulo-insta">📸 Legenda para o Instagram</h2>
            <p className="m-0 rounded-base border border-border bg-white p-4 break-words whitespace-pre-line">{instagramCaption}</p>
            <CopyButton text={instagramCaption} label="Copiar legenda" />
          </section>
        </div>
      </div>
    </div>
  )
}
