import { useState } from 'react'
import './index.css'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label="Nativa Imobiliaria — início" onClick={closeMenu}>
        <span className="brand-mark" aria-hidden="true">N</span>
        <span>NATIVA IMOBILIARIA<span className="brand-subtitle">IMÓVEIS &amp; PROJETOS</span></span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
      </button>

      <nav id="primary-navigation" className={menuOpen ? 'navigation is-open' : 'navigation'}>
        <a href="#inicio" onClick={closeMenu}>Início</a>
        <a href="#servicos" onClick={closeMenu}>Serviços</a>
        <a href="#sobre" onClick={closeMenu}>Sobre nós</a>
        <a href="#contato" onClick={closeMenu}>Contato</a>
        <a className="nav-cta" href="#contato" onClick={closeMenu}>
          Fale com um especialista <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  )
}

export default Header
