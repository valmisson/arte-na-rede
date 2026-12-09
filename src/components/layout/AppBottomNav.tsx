import { NavLink } from 'react-router'
import { navigation } from '../../data/navigation'
import { cx } from '../../utils/text'

/** Barra no rodapé, como nos aplicativos: fácil de alcançar com o polegar. */
export default function AppBottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 grid min-h-nav grid-cols-4 border-t border-border bg-white pt-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgb(28_25_23/6%)] md:hidden" aria-label="Menu do celular">
      {navigation.map((item) => (
        <NavLink
          key={item.route}
          to={item.route}
          end={item.route === '/'}
          className={({ isActive }) =>
            cx(
              'group flex flex-col items-center justify-center gap-0.5 px-1 text-center text-[0.7rem] leading-tight no-underline',
              isActive ? 'font-extrabold text-primary-dark' : 'font-semibold text-muted',
            )
          }
        >
          <span className="grid h-8 w-13 place-items-center rounded-full text-[1.3rem] transition-colors duration-200 group-aria-[current=page]:bg-primary-light" aria-hidden="true">{item.emoji}</span>
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
