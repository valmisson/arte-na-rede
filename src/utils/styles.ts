import { cx } from './text'

/**
 * Combinações de classes Tailwind reaproveitadas em várias telas.
 * Ficam aqui (e não espalhadas) para manter botões, cartões e campos iguais
 * em todo o site.
 */

type ButtonVariant = 'primary' | 'secondary' | 'success' | 'whatsapp' | 'subtle'

const buttonVariants: Record<ButtonVariant, string> = {
  primary: 'border-transparent bg-primary text-white hover:bg-primary-dark',
  secondary: 'border-primary bg-surface text-primary-dark hover:bg-primary-light',
  success: 'border-transparent bg-success text-white hover:bg-green-800',
  whatsapp: 'border-transparent bg-whatsapp text-white hover:bg-whatsapp-dark',
  subtle: 'border-border bg-transparent text-muted hover:bg-border/40 hover:text-foreground',
}

interface ButtonOptions {
  variant?: ButtonVariant
  wide?: boolean
  large?: boolean
  className?: string
}

/** Botão arredondado com área de toque grande (mínimo 44px). */
export const button = ({ variant = 'primary', wide, large, className }: ButtonOptions = {}) =>
  cx(
    'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border-2',
    'min-h-13 px-5 py-3 text-center leading-snug font-bold no-underline',
    'transition-[transform,background-color,box-shadow] duration-150 active:scale-97',
    'disabled:cursor-not-allowed disabled:opacity-50',
    buttonVariants[variant],
    wide && 'w-full',
    large && 'min-h-16 text-lg',
    className,
  )

/** Cartão branco com borda suave e sombra. */
export const card = 'rounded-large border border-border bg-surface p-5 shadow-card'

/** Campo de formulário (input, select e textarea). */
export const input = cx(
  'min-h-13 w-full max-w-full min-w-0 rounded-base border-2 border-border bg-white px-4 py-3',
  'focus:border-accent focus:shadow-[0_0_0_4px_var(--color-accent-light)] focus:outline-none',
)

/** Largura do conteúdo principal, centralizado. */
export const container = (wide = false) =>
  cx(
    'mx-auto pt-6 pb-12',
    wide ? 'w-[min(100%_-_2rem,var(--container-wide))]' : 'w-[min(100%_-_2rem,var(--container-content))]',
  )

/** Coluna com espaço entre os blocos. */
export const stack = 'flex flex-col gap-8 *:min-w-0'

/** Etiqueta pequena e arredondada. */
export const badge = 'inline-block rounded-full bg-highlight-light px-3 py-1 text-sm font-semibold'

/** Formulário + prévia lado a lado no computador. */
export const toolLayout = 'grid items-start gap-8 *:min-w-0 tool:grid-cols-2'
export const toolPreview = 'tool:sticky tool:top-24'

/** Itens clicáveis que "sobem" ao passar o mouse. */
export const clickableCard = cx(
  'rounded-large border-2 border-border bg-white text-foreground no-underline shadow-card',
  'transition-[transform,border-color] duration-150 hover:-translate-y-0.5 hover:border-primary',
)

/** Contorno de foco para opções feitas com <label> + <input> escondido. */
export const optionFocus = 'has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-accent'
