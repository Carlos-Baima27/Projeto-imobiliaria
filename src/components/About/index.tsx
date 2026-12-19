import './index.css'

const highlights = [
  { number: '65+', label: 'Projetos concluídos' },
  { number: '70K', label: 'Clientes atendidos' },
]

function About() {
  return (
    <section className="intro section-wrap" id="sobre">
      <div className="intro-copy" data-scroll-reveal="left">
        <p className="eyebrow">Nossos serviços</p>
        <h2>Gerenciamos cada imóvel como se fosse <em>nosso.</em></h2>
        <p className="body-copy">
          Acreditamos que bons espaços começam com boas conversas. Por isso, reunimos
          experiência, cuidado e soluções práticas para acompanhar você em cada decisão.
        </p>
        <a className="text-link" href="#contato">
          Conheça a Nativa Imobiliaria <span aria-hidden="true">→</span>
        </a>
        <div className="highlight-row">
          {highlights.map((item) => (
            <div className="highlight" key={item.label}>
              <strong>{item.number}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="intro-photos" data-scroll-reveal="right">
        <img className="intro-photo-main" src="/images/home.jpeg" alt="Casa contemporânea cercada por árvores" />
        <img className="intro-photo-small" src="/images/interior.jpeg" alt="Interior acolhedor de um imóvel" />
        <span className="photo-caption">Espaços pensados para viver melhor</span>
      </div>
    </section>
  )
}

export default About
