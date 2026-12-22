import './index.css'
import { useEffect, useRef } from 'react'

function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    let rewinding = false
    let rewindTimeout: number | undefined

    const rewind = () => {
      if (!rewinding) return
      video.currentTime = Math.max(0, video.currentTime - 0.12)
    }

    const handleEnded = () => {
      rewinding = true
      rewind()
    }

    const handleSeeked = () => {
      if (!rewinding) return

      if (video.currentTime === 0) {
        rewinding = false
        void video.play()
        return
      }

      rewindTimeout = window.setTimeout(rewind, 40)
    }

    video.addEventListener('ended', handleEnded)
    video.addEventListener('seeked', handleSeeked)

    return () => {
      rewinding = false
      window.clearTimeout(rewindTimeout)
      video.removeEventListener('ended', handleEnded)
      video.removeEventListener('seeked', handleSeeked)
    }
  }, [])

  return (
    <section className="hero" id="inicio">
      <video
        ref={videoRef}
        className="hero-video"
        poster="/images/hero.jpeg"
        autoPlay
        muted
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
      <div className="hero-note">
        <span>01</span> Construindo possibilidades
      </div>
    </section>
  )
}

export default Hero
