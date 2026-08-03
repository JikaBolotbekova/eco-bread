import { Link } from 'react-router-dom'
import { Leaf, Timer, ShieldCheck, Sunrise, Hand } from 'lucide-react'
import Bubbles from '../components/Bubbles.jsx'
import Stamp from '../components/Stamp.jsx'
import PreorderBanner from '../components/PreorderBanner.jsx'
import Testimonials from '../components/Testimonials.jsx'
import { products } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'

const BENEFITS = [
  { icon: Leaf, title: '100% Natural', text: 'Just flour, water, salt and wild culture — nothing artificial.' },
  { icon: Timer, title: 'Long Fermentation', text: '24–48 hour cold ferment for flavor and easier digestion.' },
  { icon: ShieldCheck, title: 'No Preservatives', text: 'Every loaf is meant to be eaten fresh, not shelf-stable.' },
  { icon: Sunrise, title: 'Freshly Baked Daily', text: 'Small daily batches, timed to your pre-order.' },
  { icon: Hand, title: 'Handmade', text: 'Mixed, shaped and scored by hand — no shortcuts.' },
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <Bubbles />
        <div className="container hero__inner">
          <div className="fade-up">
            <div className="hero__eyebrow-row">
              <Stamp>Pre-order only</Stamp>
            </div>
            <h1>
              Eco Bread <br /> <em>Artisan Sourdough</em> Bakery
            </h1>
            <p className="hero__sub">
              Naturally fermented bread made with simple ingredients and traditional technique — no shortcuts, no preservatives, just time.
            </p>
            <div className="hero__ctas">
              <Link to="/products" className="btn btn--primary">Order Bread</Link>
              <Link to="/master-classes" className="btn btn--outline">Book Master Class</Link>
            </div>
          </div>

          <div className="hero__art">
            <img
              src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80"
              alt="Freshly baked artisan sourdough loaf with a deep golden crust"
            />
            <div className="hero__art-tag">
              <div className="n">36 hrs</div>
              <div className="s">Cold fermentation</div>
            </div>
          </div>
        </div>
      </section>

      <PreorderBanner />

      <section className="section">
        <div className="container">
          <div className="section-head section-head--center">
            <span className="eyebrow">Why Eco Bread</span>
            <h2>Baked the way bread was meant to be made</h2>
          </div>
          <div className="benefits-grid">
            {BENEFITS.map((b) => (
              <div className="benefit-card" key={b.title}>
                <div className="benefit-card__icon"><b.icon size={19} color="#a8562e" /></div>
                <h4>{b.title}</h4>
                <p>{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--cream-dark">
        <div className="container">
          <div className="section-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <span className="eyebrow">This week's bakes</span>
              <h2 className="mt-0">A small selection, ready to reserve</h2>
            </div>
            <Link to="/products" className="btn btn--outline">View full menu</Link>
          </div>
          <div className="products-grid">
            {products.slice(0, 3).map((p) => (
              <ProductCard product={p} key={p.id} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--crust">
        <div className="container">
          <div className="section-head section-head--center">
            <span className="eyebrow" style={{ color: 'var(--wheat)' }}>What people say</span>
            <h2>Loved by regulars and first-timers alike</h2>
          </div>
          <Testimonials />
        </div>
      </section>
    </>
  )
}
