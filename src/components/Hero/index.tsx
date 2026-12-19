import './index.css'

function Hero() {
  return (
    <section className="hero" id="inicio">
      <video
        className="hero-video"
        poster="/images/hero.jpeg"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-content" data-scroll-reveal="left">
        <p className="eyebrow eyebrow-light">Imóveis e projetos com propósito</p>
        <h1>Um lugar para chamar de <em>seu.</em></h1>
        <p className="hero-copy">
          Ajudamos você a encontrar, transformar e cuidar de espaços feitos para viver bem.
        </p>
        <a className="button button-gold" href="#servicos">
          Conheça nossos serviços <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="hero-note" data-scroll-reveal="up">
        <span>01</span> Construindo possibilidades
      </div>
    </section>
  )
}

export default Hero
