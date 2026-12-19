import './index.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <a className="brand brand-footer" data-scroll-reveal="left" href="#inicio">
        <span className="brand-mark" aria-hidden="true">N</span>
        <span>NATIVA IMOBILIARIA<span className="brand-subtitle">IMÓVEIS &amp; PROJETOS</span></span>
      </a>
      <p data-scroll-reveal="up">Espaços com propósito. Relações para a vida.</p>
      <a className="footer-top" data-scroll-reveal="right" href="#inicio">Voltar ao topo ↑</a>
      <small data-scroll-reveal="up">© {currentYear} Nativa Imobiliaria. Todos os direitos reservados.</small>
    </footer>
  )
}

export default Footer
