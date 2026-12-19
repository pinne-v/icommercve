import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react'
import type { PageProps } from '../types'

export default function HomePage({ navigate }: PageProps) {
  return (
    <main className="home-page page-enter">
      <header className="phone-topline"><a className="wordmark" href="/" onClick={(event) => { event.preventDefault(); navigate('/') }}>© commercve · 2025</a></header>
      <section className="home-grid" aria-label="Menu utama i.commercve">
        <article className="home-hero tile-cream">
          <div className="hero-copy">
            <h1>COMMERCVE</h1>
            <p className="hero-description">Your ideas, our creative touch. 
Explore digital designs and 
creative services made to bring 
your imagination to life.</p>
            <button className="pill-button pill-dark" onClick={() => navigate('/more-info')}> MORE INFO <ArrowUpRight size={14} /></button>
          </div>
          <div className="apple-art" role="img" aria-label="Gambar apel i.commercve" />
        </article>

        <button className="menu-tile tile-sage" onClick={() => navigate('/pricelist')}>
          <span className="tile-topline"><span>WHAT CAN WE CREATE FOR YOU?</span><ArrowUpRight size={18} /></span>
          <span className="menu-title">PRICE<br />LIST</span>
          <span className="tile-bottom"><span>From simple edits to custom visual projects find the right service for your next idea.</span><span className="round-arrow"><ArrowDownRight size={10} /></span></span>
        </button>

        <article className="order-hero tile-orange">
          <div className="order-sticker"><Sparkles size={16} /><span>FOR<br />YOU</span></div>
          <p className="eyebrow">YOUR IDEAS, JUST A 
FEW CLICKS AWAY.</p>
          <h2>ORDER<br />NOW</h2>
          <button className="pill-button pill-cream" onClick={() => navigate('/order-form')}>ORDER HERE <ArrowUpRight size={15} /></button>
        </article>
      </section>
      <footer className="site-footer"><span>© commercve · 2025</span></footer>
    </main>
  )
}
