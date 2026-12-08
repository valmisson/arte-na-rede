/** Itens do menu (cabeçalho no computador e barra inferior no celular). */
import type { Tool, NavItem } from '../types'

export const navigation: NavItem[] = [
  { route: '/', label: 'Início', emoji: '🏠' },
  { route: '/trilha', label: 'Passo a passo', emoji: '🧭' },
  { route: '/ferramentas', label: 'Ferramentas', emoji: '🧰' },
  { route: '/sobre', label: 'Sobre', emoji: '💡' },
]

/** Ferramentas práticas (tela /ferramentas). */
export const tools: Tool[] = [
  {
    route: '/ferramentas/bio',
    emoji: '✍️',
    title: 'Criador de bio',
    description: 'Responda 4 perguntas e receba 3 opções de frase de apresentação para o seu perfil.',
  },
  {
    route: '/ferramentas/convite',
    emoji: '🎉',
    title: 'Convite de evento',
    description: 'Preencha os dados do show, feira ou apresentação e receba o convite pronto para WhatsApp e Instagram.',
  },
  {
    route: '/ferramentas/plano',
    emoji: '🗓️',
    title: 'Plano da semana',
    description: 'Diga quantas vezes por semana consegue postar e receba ideias para cada dia, com legenda pronta.',
  },
]
