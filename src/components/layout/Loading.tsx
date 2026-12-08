import { container } from '../../utils/styles'

/** Mostrado por um instante enquanto a primeira tela carrega. */
export default function Loading() {
  return (
    <p className={`${container()} text-muted`} role="status">
      Carregando…
    </p>
  )
}
