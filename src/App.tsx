import { ArrowDown, ArrowUpRight, Github, Youtube } from 'lucide-react'
import Scene from './components/Scene'

const email = 'contact_aniket.banerjee@proton.me'

export default function App() {
  return (
    <main className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <Scene />

      <header className="site-header">
        <a className="wordmark" href="/" aria-label="buildwithAniket home">
          <span className="wordmark-mark">b<span>.</span></span>
          <span className="wordmark-name">buildwith<span>Aniket</span></span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          <a className="nav-active" href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#expertise">Expertise</a>
          <a href="#building">Building</a>
        </nav>

        <a className="header-contact" href={`mailto:${email}?subject=Let's%20build%20something`}>
          Let's talk <ArrowUpRight size={15} strokeWidth={1.8} />
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="status-dot" />
            <span>INDEPENDENT DEVELOPER · INDIA</span>
          </div>

          <h1>
            I build beyond
            <br />
            the boundaries
            <br />
            of <span className="gradient-word">software.</span>
          </h1>

          <p className="hero-description">
            From hardware to applications. From ideas to engineering.
            I turn complex concepts into thoughtful digital experiences
            and working systems.
          </p>

          <div className="hero-actions">
            <a className="button-primary" href={`mailto:${email}?subject=Project%20enquiry`}>
              Work with me <ArrowUpRight size={17} />
            </a>
            <a className="button-secondary" href="#building">
              Explore what I'm building <span>↗</span>
            </a>
          </div>

          <div className="hero-footnote">
            <span className="footnote-line" />
            <span>SOFTWARE · SYSTEMS · PRODUCT ENGINEERING</span>
          </div>
        </div>

        <div className="scene-label scene-label-top">
          <span className="label-index">01 /</span>
          <span>AN EXPLORATION IN FORM & FUNCTION</span>
        </div>
        <div className="scene-label scene-label-bottom">
          <span className="coordinate">25°N 82°E</span>
          <span className="coordinate-divider" />
          <span>BUILT WITH CURIOSITY</span>
        </div>
      </section>

      <div className="hero-bottom">
        <a className="scroll-cue" href="#about">
          <span className="scroll-icon"><ArrowDown size={14} /></span>
          <span>SCROLL TO EXPLORE</span>
        </a>

        <div className="hero-socials">
          <a href="https://github.com/buildwithaiket" target="_blank" rel="noreferrer" aria-label="GitHub profile">
            <Github size={16} />
          </a>
          <a href="https://www.youtube.com/@buildwithaiket" target="_blank" rel="noreferrer" aria-label="YouTube channel">
            <Youtube size={17} />
          </a>
        </div>
      </div>

      <section className="below-fold" id="about">
        <div className="section-kicker">A LITTLE ABOUT THE APPROACH</div>
        <div className="below-grid">
          <h2>Curiosity is the<br /><span>starting point.</span></h2>
          <p>
            I'm Aniket Banerjee, a software developer and digital product
            builder exploring the space between software, hardware and
            human ideas. I enjoy understanding how things work, then
            building something useful from that understanding.
          </p>
        </div>
      </section>

      <section className="below-fold expertise-preview" id="expertise">
        <div className="section-kicker">THE TOOLBOX</div>
        <div className="expertise-list">
          <span>WEB APPLICATIONS</span>
          <span>DESKTOP SOFTWARE</span>
          <span>EMBEDDED SYSTEMS</span>
          <span>PRODUCT ENGINEERING</span>
          <span>GAME TECHNOLOGY</span>
          <span>INFRASTRUCTURE</span>
        </div>
      </section>

      <section className="below-fold building-preview" id="building">
        <div className="section-kicker">CURRENTLY BUILDING</div>
        <div className="building-grid">
          <article>
            <span className="project-number">01 / DESKTOP SOFTWARE</span>
            <h3>Zyro Client</h3>
            <p>A Minecraft launcher built with Rust. Currently under development.</p>
          </article>
          <article>
            <span className="project-number">02 / GAME INFRASTRUCTURE</span>
            <h3>Zyro Panel</h3>
            <p>A game server management panel. Currently under development.</p>
          </article>
        </div>
      </section>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} buildwithAniket</span>
        <a href={`mailto:${email}`}>CONTACT BY EMAIL <ArrowUpRight size={13} /></a>
      </footer>
    </main>
  )
}