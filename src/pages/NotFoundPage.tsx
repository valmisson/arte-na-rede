import { Link } from 'react-router'
import { button, container, stack } from '../utils/styles'

export default function NotFoundPage() {
  return (
    <div className={`${container()} ${stack} items-center pt-16! text-center`}>
      <p className="m-0 text-[5rem] leading-none" aria-hidden="true">🎭</p>
      <h1>Ops! Essa página saiu de cena.</h1>
      <p className="text-muted">O endereço pode ter sido digitado errado. Mas não se preocupe, é só voltar:</p>
      <Link to="/" className={button({ large: true })}>
        🏠 Voltar para o início
      </Link>
    </div>
  )
}
