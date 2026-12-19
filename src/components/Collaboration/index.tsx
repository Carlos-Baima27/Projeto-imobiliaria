import { useState } from 'react'
import './index.css'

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

function Collaboration() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(0)

  return (
    <section className="collaboration">
      <div
        className="collaboration-image"
        data-scroll-reveal="left"
        role="img"
        aria-label="Detalhe de um projeto residencial"
      />
      <div className="collaboration-copy" data-scroll-reveal="right">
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
  )
}

export default Collaboration
