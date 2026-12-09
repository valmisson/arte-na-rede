import { useEffect, useRef } from 'react'
import { Outlet, ScrollRestoration, useLocation, useMatches } from 'react-router'
import type { UIMatch } from 'react-router'
import type { RouteHandle } from '../../types'
import AppHeader from './AppHeader'
import AppFooter from './AppFooter'
import AppBottomNav from './AppBottomNav'

export default function Layout() {
  const { pathname } = useLocation()
  const content = useRef<HTMLElement>(null)
  const previousPath = useRef(pathname)
  const focusContent = () => content.current?.focus({ preventScroll: true })

  // Título da aba: vem do "handle" da rota (pode depender dos parâmetros, como no passo)
  const route = useMatches().at(-1) as UIMatch<unknown, RouteHandle | undefined> | undefined
  const title = route?.handle?.title
  const currentTitle = typeof title === 'function' ? title(route!.params) : title
  useEffect(() => {
    document.title = `${currentTitle ?? 'Início'} · Arte na Rede`
  }, [currentTitle])

  // Leitores de tela: ao trocar de página, o foco vai para o novo conteúdo.
  useEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    focusContent()
  }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col">
      <button
        type="button"
        className="sr-only z-100 cursor-pointer rounded-base bg-accent px-4 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        onClick={focusContent}
      >
        Pular para o conteúdo
      </button>
      <AppHeader />
      <main id="content" ref={content} tabIndex={-1} className="flex-1">
        {/* key: cada página "entra" com animação e começa com estado limpo */}
        <div key={pathname} className="animate-enter">
          <Outlet />
        </div>
      </main>
      <AppFooter />
      <AppBottomNav />
      <ScrollRestoration />
    </div>
  )
}
