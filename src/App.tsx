import { useState, type FormEvent } from 'react'
import './App.css'

const currentYear = new Date().getFullYear()

const photos = {
  hero: 'https://templatekit.brothergrounds.com/astana/wp-content/uploads/sites/6/2020/12/Image-PULDYE5.jpg',
  home: 'https://templatekit.brothergrounds.com/astana/wp-content/uploads/sites/6/2020/12/Image-PDZCRJV.jpg',
  interior: 'https://templatekit.brothergrounds.com/astana/wp-content/uploads/sites/6/2020/12/Image-P2DGAD8.jpg',
  garden: 'https://templatekit.brothergrounds.com/astana/wp-content/uploads/sites/6/2020/12/Image-PWH4FPG.jpg',
  location: 'https://templatekit.brothergrounds.com/astana/wp-content/uploads/sites/6/2020/12/Image-P2DGAD8.jpg',
  building: 'https://templatekit.brothergrounds.com/astana/wp-content/uploads/sites/6/2020/12/Image-7AS7RFB.jpg',
}

const highlights = [
  { number: '65+', label: 'Projetos concluídos' },
  { number: '70K', label: 'Clientes atendidos' },
]

const services = [
  {
    number: '01',
    title: 'Design que acolhe',
    description:
      'Ambientes bem planejados, com personalidade e atenção aos detalhes que fazem uma casa virar lar.',
  },
  {
    number: '02',
    title: 'Equipe especializada',
    description:
      'Arquitetos, consultores e profissionais experientes acompanhando cada etapa do seu projeto.',
  },
  {
    number: '03',
    title: 'Gestão transparente',
    description:
      'Prazos, custos e decisões apresentados com clareza, do primeiro encontro à entrega das chaves.',
  },
  {
    number: '04',
    title: 'Soluções completas',
    description:
      'Do planejamento à execução, coordenamos os serviços necessários para uma experiência tranquila.',
  },
  {
    number: '05',
    title: 'Escolhas conscientes',
    description:
      'Materiais e soluções pensados para unir conforto, durabilidade e respeito ao meio ambiente.',
  },
  {
    number: '06',
    title: 'Preparação cuidadosa',
    description:
      'Cada imóvel é acompanhado de perto para entregar qualidade e segurança em todos os detalhes.',
  },
]

const questions = [
  {
    question: 'Como funciona o primeiro atendimento?',
    answer:
      'Vamos entender o que você procura, apresentar as possibilidades e combinar os próximos passos sem compromisso.',
  },
  {
    question: 'A equipe acompanha o projeto até a entrega?',
    answer:
      'Sim. Nossa equipe acompanha as etapas combinadas e mantém você informado sobre o andamento do projeto.',
  },
  {
    question: 'Posso solicitar uma solução personalizada?',
    answer:
      'Claro. Cada pessoa e cada imóvel têm necessidades diferentes; conversamos para encontrar a solução ideal para você.',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openQuestion, setOpenQuestion] = useState<number | null>(0)
  const [subscribed, setSubscribed] = useState(false)

  function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubscribed(true)
    event.currentTarget.reset()
  }

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Astana — início" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">A</span>
          <span>ASTANA<span className="brand-subtitle">IMÓVEIS &amp; PROJETOS</span></span>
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
          <a className="nav-cta" href="#contato" onClick={closeMenu}>Fale com um especialista <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main>
        <section
          className="hero"
          id="inicio"
          style={{ backgroundImage: `linear-gradient(90deg, rgba(20, 29, 42, .78), rgba(20, 29, 42, .2)), url("${photos.hero}")` }}
        >
          <div className="hero-content">
            <p className="eyebrow eyebrow-light">Imóveis e projetos com propósito</p>
            <h1>Um lugar para chamar de <em>seu.</em></h1>
            <p className="hero-copy">
              Ajudamos você a encontrar, transformar e cuidar de espaços feitos para viver bem.
            </p>
            <a className="button button-gold" href="#servicos">Conheça nossos serviços <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-note"><span>01</span> Construindo possibilidades</div>
        </section>

        <section className="intro section-wrap" id="sobre">
          <div className="intro-copy">
            <p className="eyebrow">Nossos serviços</p>
            <h2>Gerenciamos cada imóvel como se fosse <em>nosso.</em></h2>
            <p className="body-copy">
              Acreditamos que bons espaços começam com boas conversas. Por isso, reunimos
              experiência, cuidado e soluções práticas para acompanhar você em cada decisão.
            </p>
            <a className="text-link" href="#contato">Conheça a Astana <span aria-hidden="true">→</span></a>
            <div className="highlight-row">
              {highlights.map((item) => (
                <div className="highlight" key={item.label}>
                  <strong>{item.number}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="intro-photos">
            <img className="intro-photo-main" src={photos.home} alt="Casa contemporânea cercada por árvores" />
            <img className="intro-photo-small" src={photos.interior} alt="Interior acolhedor de um imóvel" />
            <span className="photo-caption">Espaços pensados para viver melhor</span>
          </div>
        </section>

        <section className="spaces-section">
          <div className="section-wrap">
            <div className="section-heading">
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
              {[
                { title: 'Verde por perto', image: photos.garden, alt: 'Área verde junto a um imóvel' },
                { title: 'Localização especial', image: photos.location, alt: 'Detalhe de uma residência contemporânea' },
                { title: 'Arquitetura criativa', image: photos.building, alt: 'Projeto arquitetônico contemporâneo' },
              ].map((space, index) => (
                <a className="space-card" href="#contato" key={space.title}>
                  <img src={space.image} alt={space.alt} loading="lazy" />
                  <span className="space-number">0{index + 1}</span>
                  <span className="space-title">{space.title}<span aria-hidden="true">↗</span></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="services section-wrap" id="servicos">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Plataforma integrada</p>
              <h2>Serviços para cada etapa <em>do caminho.</em></h2>
            </div>
            <p className="body-copy">
              Uma equipe parceira para transformar planos em espaços bem resolvidos.
            </p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <span className="service-number">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="collaboration">
          <div className="collaboration-image" role="img" aria-label="Detalhe de um projeto residencial" />
          <div className="collaboration-copy">
            <p className="eyebrow eyebrow-light">Nossa forma de trabalhar</p>
            <h2>Confiança em cada <em>conversa.</em></h2>
            <p>
              A colaboração está no centro de tudo. Ouvimos suas ideias, compartilhamos
              conhecimento e cuidamos dos detalhes junto com você.
            </p>
            <div className="faq-list">
              {questions.map((item, index) => (
                <div className="faq-item" key={item.question}>
                  <button
                    type="button"
                    aria-expanded={openQuestion === index}
                    onClick={() => setOpenQuestion(openQuestion === index ? null : index)}
                  >
                    {item.question}
                    <span aria-hidden="true">{openQuestion === index ? '−' : '+'}</span>
                  </button>
                  {openQuestion === index && <p>{item.answer}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="newsletter section-wrap" id="contato">
          <div>
            <p className="eyebrow">Fique por dentro</p>
            <h2>Inspiração para o seu <em>próximo passo.</em></h2>
            <p className="body-copy">Receba novidades, ideias e oportunidades imobiliárias selecionadas.</p>
          </div>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <label className="visually-hidden" htmlFor="newsletter-email">Seu e-mail</label>
            <input id="newsletter-email" name="email" type="email" placeholder="Seu melhor e-mail" required />
            <button className="button button-dark" type="submit">Quero receber <span aria-hidden="true">↗</span></button>
            <p className="form-message" aria-live="polite">
              {subscribed
                ? 'Cadastro demonstrativo concluído. Conecte um serviço para receber inscrições.'
                : 'Formulário demonstrativo: o envio ainda não está conectado a um serviço.'}
            </p>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand brand-footer" href="#inicio">
          <span className="brand-mark" aria-hidden="true">A</span>
          <span>ASTANA<span className="brand-subtitle">IMÓVEIS &amp; PROJETOS</span></span>
        </a>
        <p>Espaços com propósito. Relações para a vida.</p>
        <a className="footer-top" href="#inicio">Voltar ao topo ↑</a>
        <small>© {currentYear} Astana. Todos os direitos reservados.</small>
      </footer>
    </>
  )
}

export default App
