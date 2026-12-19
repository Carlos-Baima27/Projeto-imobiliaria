import './index.css'

const spaces = [
  { title: 'Verde por perto', image: '/images/garden.jpeg', alt: 'Área verde junto a um imóvel' },
  { title: 'Localização especial', image: '/images/location.jpeg', alt: 'Detalhe de uma residência contemporânea' },
  { title: 'Arquitetura criativa', image: '/images/building.jpeg', alt: 'Projeto arquitetônico contemporâneo' },
]

function Spaces() {
  return (
    <section className="spaces-section">
      <div className="section-wrap">
        <div className="section-heading" data-scroll-reveal="up">
          <div>
            <p className="eyebrow">O que nos inspira</p>
            <h2>Um jeito melhor de <em>morar.</em></h2>
          </div>
          <p className="body-copy">
            Mais do que imóveis, criamos experiências que conectam pessoas aos lugares
            onde a vida acontece.
          </p>
        </div>
        <div className="space-grid">
          {spaces.map((space, index) => (
            <a className="space-card" data-scroll-reveal="up" href="#contato" key={space.title}>
              <img src={space.image} alt={space.alt} loading="lazy" />
              <span className="space-number">0{index + 1}</span>
              <span className="space-title">{space.title}<span aria-hidden="true">↗</span></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Spaces
