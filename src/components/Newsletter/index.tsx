import { useState, type FormEvent } from 'react'
import './index.css'

function Newsletter() {
  const [subscribed, setSubscribed] = useState(false)

  function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubscribed(true)
    event.currentTarget.reset()
  }

  return (
    <section className="newsletter section-wrap" id="contato">
      <div data-scroll-reveal="left">
        <p className="eyebrow">Fique por dentro</p>
        <h2>Inspiração para o seu <em>próximo passo.</em></h2>
        <p className="body-copy">Receba novidades, ideias e oportunidades imobiliárias selecionadas.</p>
      </div>
      <form className="newsletter-form" data-scroll-reveal="right" onSubmit={handleSubscribe}>
        <label className="visually-hidden" htmlFor="newsletter-email">Seu e-mail</label>
        <input id="newsletter-email" name="email" type="email" placeholder="Seu melhor e-mail" required />
        <button className="button button-dark" type="submit">
          Quero receber <span aria-hidden="true">↗</span>
        </button>
        <p className="form-message" aria-live="polite">
          {subscribed
            ? 'Cadastro demonstrativo concluído. Conecte um serviço para receber inscrições.'
            : 'Formulário demonstrativo: o envio ainda não está conectado a um serviço.'}
        </p>
      </form>
    </section>
  )
}

export default Newsletter
