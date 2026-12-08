import { profiles } from '../data/profiles'
import { useProfile } from '../hooks/useProfile'
import { cx } from '../utils/text'
import { optionFocus } from '../utils/styles'

/** Rádios nativos estilizados como cartões: funcionam com teclado e leitor de tela. */
export default function ProfileSelector() {
  const { profileId, setProfileId } = useProfile()

  return (
    <fieldset className="m-0 grid grid-cols-[repeat(auto-fit,minmax(9.5rem,1fr))] gap-3 border-0 p-0">
      <legend className="sr-only">Que tipo de arte você faz?</legend>
      {profiles.map((p) => (
        <label key={p.id} className={cx(
            'relative flex cursor-pointer flex-col gap-1 rounded-large border-2 p-4 transition-[border-color,transform,background-color] duration-150 hover:border-primary active:scale-98',
            optionFocus,
            profileId === p.id ? 'border-primary bg-primary-light' : 'border-border bg-white',
          )}>
          <input
            type="radio"
            name="profile"
            value={p.id}
            checked={profileId === p.id}
            onChange={() => setProfileId(p.id)}
            className="sr-only"
          />
          <span className="text-[2rem] leading-tight" aria-hidden="true">{p.emoji}</span>
          <span className="leading-snug font-extrabold">{p.name}</span>
          <span className="text-[0.8125rem] leading-snug text-muted">{p.description}</span>
          {profileId === p.id && (
            <span className="absolute top-2.5 right-2.5 grid size-7 place-items-center rounded-full bg-primary font-extrabold text-white" aria-hidden="true">✓</span>
          )}
        </label>
      ))}
    </fieldset>
  )
}
