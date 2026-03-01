import { useEffect, useRef, useState } from 'react'
import { useBattlefieldSound } from './useBattlefieldSound'
import ScrollTank from './ScrollTank'
import HoloWeapons from './HoloWeapons'
import './App.css'

const CONTRACT_ADDRESS = 'PASTE_YOUR_CA_HERE'
const TWITTER_URL = 'https://x.com/SpecialForcesCoin'

function App() {
  const { play } = useBattlefieldSound()
  const roadmapRef = useRef<HTMLElement>(null)
  const [copied, setCopied] = useState(false)

  const handleCtaClick = () => {
    play()
  }

  const handleCopyCA = () => {
    navigator.clipboard.writeText(CONTRACT_ADDRESS)
    setCopied(true)
    play()
    setTimeout(() => setCopied(false), 2000)
  }

  const scrollToSection = (ref: React.RefObject<HTMLElement | null>) => {
    play()
    ref.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    )

    document.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="app">
      <header className="hero">
        <div className="hero-bg">
          <img
            src="/hero-squad.jpg"
            alt="Special Forces animal squad"
            className="hero-img"
          />
          <div className="hero-overlay" />
        </div>

        <div className="hero-content">
          <h1 className="hero-title hero-animate">SPECIAL FORCES</h1>
          <p className="hero-subtitle hero-animate">
            Deployed to eliminate red candles.
          </p>
          <div className="hero-ctas hero-animate">
            <button
              className="cta cta-primary"
              onClick={() => scrollToSection(roadmapRef)}
            >
              ENLIST NOW
            </button>
            <button className="cta cta-secondary" onClick={handleCtaClick}>
              BUY $FORCES
            </button>
            <a
              href={TWITTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cta cta-twitter"
              onClick={() => play()}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="x-icon">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              TWITTER
            </a>
          </div>

          <div className="ca-row hero-animate">
            <span className="ca-label">CA</span>
            <span className="ca-address">{CONTRACT_ADDRESS}</span>
            <button className="ca-copy-btn" onClick={handleCopyCA}>
              {copied ? '✓ COPIED' : 'COPY'}
            </button>
          </div>
        </div>
      </header>

      <ScrollTank />

      <div className="action-banner animate-on-scroll">
        <img src="/hero-action.jpg" alt="Squad in action" className="action-banner-img" />
        <div className="action-banner-overlay">
          <span className="action-banner-text">WAR ON RED CANDLES — ACTIVE</span>
        </div>
      </div>


      <section className="roadmap-section" ref={roadmapRef}>
        <HoloWeapons />
        <div className="container animate-on-scroll">
          <h2 className="section-title">OPERATION ROADMAP</h2>
          <div className="roadmap">
            <div className="roadmap-phase">
              <span className="phase-num">01</span>
              <h3>Recruit Degens</h3>
              <p>Assemble the squad. No weak hands.</p>
            </div>
            <div className="roadmap-phase">
              <span className="phase-num">02</span>
              <h3>Airstrike Paper Hands</h3>
              <p>Eliminate sell pressure. Charts go up.</p>
            </div>
            <div className="roadmap-phase">
              <span className="phase-num">03</span>
              <h3>Global Chart Domination</h3>
              <p>Green candles only. Mission complete.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>Special Forces $FORCES — No real-world politics. Just memes and green candles.</p>
      </footer>
    </div>
  )
}

export default App
