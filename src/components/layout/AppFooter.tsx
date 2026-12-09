import { Link } from 'react-router'

export default function AppFooter() {
  return (
    <footer className="border-t border-border bg-white px-4 pt-8 pb-[calc(var(--spacing-nav)+env(safe-area-inset-bottom)+2rem)] text-center text-sm *:not-last:mb-2 md:pb-8">
      <p>
        <strong>Arte na Rede</strong> · gratuito, sem cadastro e sem anúncios.
      </p>
      <p className="text-muted">
        Projeto de Extensão I — Bacharelado em Engenharia de Software
        <br />
        Programa de Ação e Difusão Cultural · <Link to="/sobre">Sobre o projeto e os ODS</Link>
      </p>
    </footer>
  )
}
