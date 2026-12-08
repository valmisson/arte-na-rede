import { useCopy } from '../../hooks/useCopy'
import { button } from '../../utils/styles'

interface Props {
  text: string
  label?: string
}

export default function CopyButton({ text, label = 'Copiar texto' }: Props) {
  const { copied, copy } = useCopy()

  return (
    <>
      <button
        type="button"
        className={button({ wide: true, variant: copied ? 'success' : 'primary' })}
        disabled={!text}
        onClick={() => copy(text)}
      >
        <span aria-hidden="true">{copied ? '✅' : '📋'}</span>
        {copied ? 'Copiado! Agora é só colar' : label}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Texto copiado' : ''}
      </span>
    </>
  )
}
