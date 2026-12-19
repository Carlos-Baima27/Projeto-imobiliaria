import './index.css'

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

function Services() {
  return (
    <section className="services section-wrap" id="servicos">
      <div className="section-heading" data-scroll-reveal="up">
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
          <article className="service-card" data-scroll-reveal="up" key={service.number}>
            <span className="service-number">{service.number}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Services
