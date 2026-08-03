import PreorderBanner from '../components/PreorderBanner.jsx'
import Stamp from '../components/Stamp.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { products } from '../data/products.js'

export default function Products() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Our menu</span>
          <h1>Bread, baked only when you ask for it</h1>
          <p>
            Every item below is made in small batches to order. Choose your bread, pick a pickup date, and we'll have it
            warm and ready.
          </p>
          <Stamp>Pre-order · 24h notice required</Stamp>
        </div>
      </section>

      <PreorderBanner />

      <section className="section">
        <div className="container">
          <div className="products-grid">
            {products.map((p) => (
              <ProductCard product={p} key={p.id} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
