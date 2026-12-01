import { useEffect, useRef, useState } from 'react'
import heroArt from '../imgs/Busto Dourado da Força Perdida.png'
import ebook1 from '../imgs/O Despertar Fora do Automático.png'
import ebook2 from '../imgs/Rotina de Sucesso nas Montanhas.png'
import ebook3 from '../imgs/Olhares Sob a Lei da Atração.png'
import ebook4 from '../imgs/Guia Shape_ Esculpindo um Corpo Forte.png'
import ebook5 from '../imgs/Guerreiro Estoico_ Autocontrole e Autodisciplina (1).png'
import ebook6 from '../imgs/Porquinho-Poupador_ Mil Reais em 7 Dias.png'
import ebook7 from '../imgs/Guia Prático_ Crescimento Espiritual.png'
import bonus1 from '../imgs/Guia Financeiro_ Vida Próspera.png'
import bonus2 from '../imgs/Guia de Estilo_ Aparência Imbatível.png'
import bonus3 from '../imgs/bonus-confianca.png'
import bonus4 from '../imgs/Guia para um Instagram Atraente.png'

const socialProofSlides = ['01', '02', '03']

function App() {
  const messages = Array.from({ length: 8 })
  const [isCarouselPaused, setIsCarouselPaused] = useState(false)
  const [isSocialCarouselPaused, setIsSocialCarouselPaused] = useState(false)
  const resumeTimer = useRef<number | null>(null)
  const socialResumeTimer = useRef<number | null>(null)

  const benefits = [
    {
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <path d="m15.5 8.5-2.8 4.7L8 15.5l2.8-4.7 4.7-2.3Z" />
        </svg>
      ),
      title: 'Mais clareza',
      description: 'Entenda o que realmente importa para você e faça escolhas com mais consciência.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5 20c.8-3.2 3.3-5 7-5s6.2 1.8 7 5" />
        </svg>
      ),
      title: 'Confiança em si',
      description: 'Reconheça suas capacidades e valorize o caminho que está construindo.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 19h14M6 15h4v4H6zM10 10h4v9h-4zM14 5h4v14h-4z" />
        </svg>
      ),
      title: 'Ação com constância',
      description: 'Transforme intenção em passos possíveis, respeitando o seu ritmo.',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 22s8-6.2 8-13a8 8 0 1 0-16 0c0 6.8 8 13 8 13Z" />
          <circle cx="12" cy="9" r="2.5" />
        </svg>
      ),
      title: 'Mais direção',
      description: 'Defina objetivos alinhados aos seus valores e avance com propósito.',
    },
  ]

  const productImages = [
    { src: ebook1, alt: 'Capa do ebook O Despertar Fora do Automático' },
    { src: ebook2, alt: 'Capa do ebook Rotina de Sucesso nas Montanhas' },
    { src: ebook3, alt: 'Capa do ebook Olhares Sob a Lei da Atração' },
    { src: ebook4, alt: 'Capa do Guia Shape, Esculpindo um Corpo Forte' },
    { src: ebook5, alt: 'Capa do Guerreiro Estoico, Autocontrole e Autodisciplina' },
    { src: ebook6, alt: 'Capa do Porquinho-Poupador, Mil Reais em 7 Dias' },
    { src: ebook7, alt: 'Capa do Guia Prático de Crescimento Espiritual' },
  ]

  const bonusImages = [
    { src: bonus1, alt: 'Capa do bônus Guia Financeiro: Vida Próspera' },
    { src: bonus2, alt: 'Capa do bônus Guia de Estilo: Aparência Imbatível' },
    { src: bonus3, alt: 'Capa do bônus Guia para Mais Confiança' },
    { src: bonus4, alt: 'Capa do bônus Guia para um Instagram Atraente' },
  ]

  useEffect(() => {
    return () => {
      if (resumeTimer.current !== null) window.clearTimeout(resumeTimer.current)
      if (socialResumeTimer.current !== null) window.clearTimeout(socialResumeTimer.current)
    }
  }, [])

  function pauseCarouselBriefly() {
    if (resumeTimer.current !== null) window.clearTimeout(resumeTimer.current)
    setIsCarouselPaused(true)
    resumeTimer.current = window.setTimeout(() => {
      setIsCarouselPaused(false)
      resumeTimer.current = null
    }, 5000)
  }

  function pauseSocialCarouselBriefly() {
    if (socialResumeTimer.current !== null) window.clearTimeout(socialResumeTimer.current)
    setIsSocialCarouselPaused(true)
    socialResumeTimer.current = window.setTimeout(() => {
      setIsSocialCarouselPaused(false)
      socialResumeTimer.current = null
    }, 5000)
  }

  return (
    <>
      <header className="offer-bar" aria-label="Última oferta">
        <div className="offer-track">
          {[0, 1].map((copy) => (
            <div className="offer-group" key={copy} aria-hidden={copy === 1}>
              {messages.map((_, index) => (
                <span className="offer-message" key={index}>
                  Última oferta <span aria-hidden="true">🔥</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </header>

      <main>
        <section className="hero" id="topo" aria-labelledby="hero-title">
          <img
            className="hero-art"
            src={heroArt}
            alt=""
            aria-hidden="true"
          />
          <div className="hero-shade" aria-hidden="true" />
          <h1 className="sr-only" id="hero-title">Desperte sua força</h1>

          <p className="hero-index">01 <span /> Um novo começo</p>
          <div className="hero-note">
            <span className="hero-note-mark" aria-hidden="true">✳</span>
            <p>Uma jornada de dentro para fora.<em>Começa em você.</em></p>
          </div>
          <a className="hero-cta" href="#vsl">
            Conheça a jornada <span aria-hidden="true">↗</span>
          </a>

          <p className="hero-caption">Um passo de cada vez.<br />Uma nova forma de se enxergar.</p>
          <p className="hero-side-label">Presença <span>•</span> Propósito <span>•</span> Potencial</p>
          <a className="hero-scroll" href="#vsl">
            Role para explorar <span aria-hidden="true">↓</span>
          </a>
        </section>

        <section className="vsl" id="vsl" aria-labelledby="vsl-title">
          <div className="vsl-heading">
            <p className="vsl-kicker">Uma prova real</p>
            <h2 id="vsl-title">E se o seu próximo passo começasse por dentro?</h2>
          </div>

          <div className="vsl-frame" aria-label="Espaço reservado para o vídeo de apresentação">
            <div className="vsl-placeholder">
              <span className="vsl-play" aria-hidden="true">▶</span>
              <p>Seu vídeo de apresentação entra aqui</p>
            </div>
            <span className="vsl-label">VSL <span>•</span> Apresentação</span>
          </div>
        </section>

        <section className="benefits" id="beneficios" aria-labelledby="benefits-title">
          <div className="benefits-heading">
            <p className="benefits-kicker">A experiência Despertar</p>
            <h2 id="benefits-title">O que começa a mudar <em>em você.</em></h2>
            <p className="benefits-intro">
              Um novo olhar para as escolhas, os planos e a pessoa que você está se tornando.
            </p>
          </div>

          <div className="benefit-grid">
            {benefits.map((benefit) => (
              <article className="benefit-card" key={benefit.title}>
                <span className="benefit-icon">{benefit.icon}</span>
                <span className="benefit-rule" aria-hidden="true" />
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="product-offer" id="conteudo" aria-labelledby="product-offer-title">
          <div className="product-offer-heading">
            <p className="product-offer-kicker">O que o produto oferece</p>
            <h2 id="product-offer-title">Uma jornada completa para <em>despertar.</em></h2>
            <p>Conteúdos para acompanhar você em cada etapa da sua transformação.</p>
          </div>

          <div
            className={`offer-carousel${isCarouselPaused ? ' is-paused' : ''}`}
            role="button"
            tabIndex={0}
            aria-label="Clique para pausar o carrossel por alguns segundos"
            aria-pressed={isCarouselPaused}
            onClick={pauseCarouselBriefly}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                pauseCarouselBriefly()
              }
            }}
          >
            <div className="offer-carousel-track">
              {[0, 1].map((copy) => (
                <div className="offer-carousel-set" key={copy} aria-hidden={copy === 1}>
                  {productImages.map((image) => (
                    <article className="offer-book" key={image.src}>
                      <img
                        className="offer-book-image"
                        src={image.src}
                        alt={image.alt}
                        loading="lazy"
                      />
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bonuses" id="bonus" aria-labelledby="bonuses-title">
          <div className="bonuses-heading">
            <p className="bonuses-kicker">Conteúdos extras incluídos</p>
            <h2 id="bonuses-title">Leve <em>4 bônus</em></h2>
          </div>
          <div className="bonus-grid">
            {bonusImages.map((image) => (
              <article className="bonus-item" key={image.src}>
                <img src={image.src} alt={image.alt} loading="lazy" />
              </article>
            ))}
          </div>
        </section>

        <section className="recovery" aria-labelledby="recovery-title">
          <p className="recovery-kicker">Para quem precisa de um novo começo</p>
          <div className="recovery-layout">
            <div className="recovery-copy">
              <h2 id="recovery-title">Se hoje você se sente <em>sem rumo...</em></h2>
              <p>
                Você não precisa resolver tudo de uma vez. Um primeiro passo consciente já pode
                ajudar a recuperar o movimento e enxergar novas possibilidades.
              </p>
            </div>

            <div className="recovery-cards">
              <article className="recovery-card">
                <span>01</span>
                <div>
                  <h3>Quando falta direção</h3>
                  <p>Organize suas prioridades e encontre um próximo passo possível para a sua realidade.</p>
                </div>
              </article>
              <article className="recovery-card">
                <span>02</span>
                <div>
                  <h3>Quando as finanças apertam</h3>
                  <p>Explore conteúdos sobre hábitos financeiros e escolhas mais conscientes com o dinheiro.</p>
                </div>
              </article>
              <article className="recovery-card">
                <span>03</span>
                <div>
                  <h3>Quando a confiança diminui</h3>
                  <p>Volte a investir em si com materiais sobre disciplina, autocuidado e comunicação.</p>
                </div>
              </article>
            </div>
          </div>
          <p className="recovery-note">Mudanças consistentes começam com um primeiro passo.</p>
        </section>

        <section className="social-proof" aria-labelledby="social-proof-title">
          <div className="social-proof-heading">
            <p className="social-proof-kicker">Prova social</p>
            <h2 id="social-proof-title">Histórias de quem escolheu <em>começar.</em></h2>
            <p>Conversas reais de pessoas que deram o primeiro passo com o Despertar.</p>
          </div>

          <div
            className={`offer-carousel social-carousel${isSocialCarouselPaused ? ' is-paused' : ''}`}
            role="button"
            tabIndex={0}
            aria-roledescription="carrossel"
            aria-label="Carrossel de conversas de clientes. Clique para pausar por alguns segundos."
            aria-pressed={isSocialCarouselPaused}
            onClick={pauseSocialCarouselBriefly}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                pauseSocialCarouselBriefly()
              }
            }}
          >
            <div className="offer-carousel-track social-carousel-track">
              {[0, 1].map((copy) => (
                <div className="offer-carousel-set social-carousel-set" key={copy} aria-hidden={copy === 1}>
                  {socialProofSlides.map((slide) => (
                    <article className="social-slide" key={`${copy}-${slide}`}>
                      <div className="social-placeholder">
                        <svg viewBox="0 0 48 48" aria-hidden="true">
                          <path d="M8 11.5A5.5 5.5 0 0 1 13.5 6h21a5.5 5.5 0 0 1 5.5 5.5v15a5.5 5.5 0 0 1-5.5 5.5H21l-9 8v-8.6a5.5 5.5 0 0 1-4-5.3v-14.6Z" />
                          <path d="M16 17h16M16 23h11" />
                        </svg>
                        <p>Imagem de conversa real<br />será adicionada aqui</p>
                      </div>
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pricing" id="oferta" aria-labelledby="pricing-title">
          <div className="pricing-content">
            <p className="pricing-kicker">Condição especial</p>
            <h2 id="pricing-title">Sua jornada pode começar <em>hoje.</em></h2>
            <div className="pricing-card">
              <p className="price-before">De <span>R$ 149,90</span></p>
              <p className="price-after-label">Por apenas</p>
              <p className="price-current"><span>R$</span> 35<span className="price-cents">,00</span></p>
              <p className="price-limited">Aproveite essa oferta por tempo limitado!</p>
              <a className="pricing-cta" href="https://pay.kiwify.com.br/hPxzinR">
                Quero começar agora <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="faq" id="faq" aria-labelledby="faq-title">
          <div className="faq-heading">
            <p className="faq-kicker">Perguntas frequentes</p>
            <h2 id="faq-title">Dúvidas antes de <em>começar?</em></h2>
          </div>

          <div className="faq-list">
            <details className="faq-item">
              <summary>O que é o Despertar?</summary>
              <p>Uma coleção digital de guias sobre desenvolvimento pessoal, hábitos, confiança, finanças, estilo e espiritualidade.</p>
            </details>
            <details className="faq-item">
              <summary>O que está incluído?</summary>
              <p>Você recebe os sete materiais principais apresentados no carrossel e os quatro bônus desta página.</p>
            </details>
            <details className="faq-item">
              <summary>Como faço para comprar?</summary>
              <p>Clique em “Quero começar agora” para ir ao checkout da Kiwify e concluir a compra.</p>
            </details>
            <details className="faq-item">
              <summary>Preciso consumir todo o conteúdo de uma vez?</summary>
              <p>Não. Você pode explorar os guias no seu ritmo e começar pelo tema que fizer mais sentido para você.</p>
            </details>
            <details className="faq-item">
              <summary>O produto garante resultados específicos?</summary>
              <p>Não há garantia de um resultado específico. Os materiais oferecem ideias e orientações; os resultados variam conforme a realidade e a aplicação de cada pessoa.</p>
            </details>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand-block">
            <a className="footer-brand" href="#topo">DESPERTAR<span>•</span></a>
            <p>Um passo de cada vez.<br />Uma nova forma de se enxergar.</p>
          </div>

          <nav className="footer-nav" aria-label="Navegação do rodapé">
            <p className="footer-label">Navegue</p>
            <a href="#topo">Início</a>
            <a href="#conteudo">O que você recebe</a>
            <a href="#bonus">Bônus</a>
            <a href="#oferta">Oferta</a>
            <a href="#faq">Dúvidas frequentes</a>
          </nav>

          <div className="footer-social">
            <p className="footer-label">Acompanhe</p>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle className="social-icon-dot" cx="17.5" cy="6.8" r="0.8" />
              </svg>
              <span>Instagram</span>
            </a>
            <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer" aria-label="TikTok">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14 3v11.2a4.2 4.2 0 1 1-3.5-4.1v3.2a1.2 1.2 0 1 0 .5 1V3h3Zm0 0c.5 2.6 2.2 4.2 5 4.5v3.2a9 9 0 0 1-5-1.9" />
              </svg>
              <span>TikTok</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Despertar. Todos os direitos reservados.</p>
          <div className="footer-payment" aria-label="Pagamento processado pela Kiwify">
            <span>Pagamento processado por</span>
            <span className="footer-kiwify-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32">
                <path d="M27.5 16A11.5 11.5 0 1 1 16 4.5" />
                <path d="M16 4.5A11.5 11.5 0 0 1 27.5 16" />
                <ellipse cx="12" cy="11" rx="1.4" ry="2.1" transform="rotate(-34 12 11)" />
                <ellipse cx="17" cy="9.8" rx="1.4" ry="2.1" />
                <ellipse cx="21" cy="12" rx="1.4" ry="2.1" transform="rotate(34 21 12)" />
                <ellipse cx="13" cy="16" rx="1.4" ry="2.1" transform="rotate(-20 13 16)" />
                <ellipse cx="18.5" cy="16" rx="1.4" ry="2.1" transform="rotate(20 18.5 16)" />
              </svg>
            </span>
            <strong>kiwify</strong>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
