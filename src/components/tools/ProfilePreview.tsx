import PhoneFrame from '../ui/PhoneFrame'

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter((p) => p.length > 2)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('')

interface Props {
  name: string
  category: string
  bio: string
  emoji?: string
}

export default function ProfilePreview({ name, category, bio, emoji = '🎨' }: Props) {
  return (
    <PhoneFrame caption="Prévia de como sua bio aparece no perfil (desenho ilustrativo)">
      <div className="text-sm leading-[1.45]">
        <div className="mb-2.5 flex items-center gap-4">
          <div className="grid size-17 flex-none place-items-center rounded-full bg-linear-135 from-primary to-accent text-[1.4rem] font-extrabold text-white shadow-[0_0_0_5px_var(--color-primary-light)] outline-3 outline-white" aria-hidden="true">{initialsOf(name) || emoji}</div>
          <dl className="m-0 flex flex-1 justify-around gap-2 text-center *:flex *:flex-col [&_dd]:-order-1 [&_dd]:m-0 [&_dd]:font-extrabold [&_dt]:text-[0.7rem] [&_dt]:text-muted" aria-hidden="true">
            <div><dt>Posts</dt><dd>12</dd></div>
            <div><dt>Seguidores</dt><dd>348</dd></div>
            <div><dt>Seguindo</dt><dd>210</dd></div>
          </dl>
        </div>
        <p className="m-0 font-extrabold break-words">{name}</p>
        <p className="m-0 text-muted break-words">{category}</p>
        <p className="mt-1 mb-3 break-words whitespace-pre-line">{bio}</p>
        <div className="mb-3 grid grid-cols-2 gap-1.5 *:rounded-lg *:bg-[#efefef] *:p-1.5 *:text-center *:font-bold [&>:first-child]:bg-blue-600 [&>:first-child]:text-white" aria-hidden="true">
          <span>Seguir</span>
          <span>Mensagem</span>
        </div>
        <div className="grid grid-cols-3 gap-0.5" aria-hidden="true">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <span key={n} className="aspect-square" style={{ background: `hsl(${20 + n * 40} 70% 75%)` }} />
          ))}
        </div>
      </div>
    </PhoneFrame>
  )
}
