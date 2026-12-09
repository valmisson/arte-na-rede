import { Link, NavLink } from 'react-router'
import { navigation } from '../../data/navigation'
import { useAccessibility } from '../../hooks/useAccessibility'
import { cx } from '../../utils/text'

export default function AppHeader() {
  const { largeText, toggleLargeText } = useAccessibility()

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/92 backdrop-blur-sm">
      <div className="mx-auto flex min-h-16 w-[min(100%_-_2rem,var(--container-wide))] items-center justify-between gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link to="/" className="flex items-center gap-2 justify-self-start text-[1.2rem] font-extrabold whitespace-nowrap text-foreground no-underline" aria-label="Arte na Rede — página inicial">
          <span className="grid size-9 place-items-center rounded-xl bg-primary-light" aria-hidden="true">🎨</span>
          <span>
            Arte <em className="text-primary not-italic">na</em> Rede
          </span>
        </Link>

        <nav className="hidden gap-1 md:flex md:justify-center" aria-label="Menu principal">
          {navigation.map((item) => (
            // NavLink marca o item ativo (e aria-current) também nas subpáginas
            <NavLink
              key={item.route}
              to={item.route}
              end={item.route === '/'}
              className={({ isActive }) =>
                cx(
                  'rounded-full px-3 py-2 font-semibold whitespace-nowrap no-underline lg:px-4',
                  isActive ? 'bg-primary text-white hover:bg-primary-dark' : 'text-foreground hover:bg-primary-light',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 justify-self-end rounded-full border-2 border-border bg-white px-3.5 py-1.5 font-bold text-foreground aria-pressed:border-accent aria-pressed:bg-accent-light"
          aria-pressed={largeText}
          aria-label="Letra maior"
          onClick={toggleLargeText}
        >
          <span aria-hidden="true">
            A<span className="text-primary">+</span>
          </span>
          <span className="text-sm whitespace-nowrap max-[420px]:hidden md:max-lg:hidden" aria-hidden="true">
            {largeText ? 'Letra normal' : 'Letra maior'}
          </span>
        </button>
      </div>
    </header>
  )
}
