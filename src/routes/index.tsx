import { createBrowserRouter, redirect } from 'react-router'
import type { ComponentType } from 'react'
import Layout from '../components/layout/Layout'
import Loading from '../components/layout/Loading'
import HomePage from '../pages/HomePage'
import { findStep } from '../data/steps'
import type { RouteHandle } from '../types'

// As demais telas são carregadas só quando a pessoa abre (site mais leve no celular).
const page = (load: () => Promise<{ default: ComponentType }>) => async () => ({
  Component: (await load()).default,
})

const title = (value: RouteHandle['title']): RouteHandle => ({ title: value })

// URLs limpas (/trilha, /ferramentas/bio). A hospedagem precisa devolver o index.html
// para qualquer rota: ver public/_redirects (Netlify).
export const router = createBrowserRouter(
  [
    {
      Component: Layout,
      HydrateFallback: Loading,
      children: [
        { index: true, Component: HomePage, handle: title('Início') },
        {
          path: 'trilha',
          lazy: page(() => import('../pages/TrailPage')),
          handle: title('Passo a passo'),
        },
        {
          path: 'trilha/:id',
          lazy: page(() => import('../pages/StepPage')),
          handle: title((params) => findStep(params.id)?.title),
          // Passo inexistente? Volta para o mapa da trilha.
          loader: ({ params }) => (findStep(params.id) ? null : redirect('/trilha')),
        },
        {
          path: 'ferramentas',
          lazy: page(() => import('../pages/ToolsPage')),
          handle: title('Ferramentas'),
        },
        {
          path: 'ferramentas/bio',
          lazy: page(() => import('../pages/tools/BioPage')),
          handle: title('Criador de bio'),
        },
        {
          path: 'ferramentas/convite',
          lazy: page(() => import('../pages/tools/InvitePage')),
          handle: title('Convite de evento'),
        },
        {
          path: 'ferramentas/plano',
          lazy: page(() => import('../pages/tools/PlanPage')),
          handle: title('Plano da semana'),
        },
        {
          path: 'sobre',
          lazy: page(() => import('../pages/AboutPage')),
          handle: title('Sobre o projeto'),
        },
        {
          path: '*',
          lazy: page(() => import('../pages/NotFoundPage')),
          handle: title('Página não encontrada'),
        },
      ],
    },
  ],
  // Prefixo do site quando publicado numa subpasta (ex.: GitHub Pages em /nome-do-repo/)
  { basename: import.meta.env.BASE_URL },
)
