import { useState } from 'react'
import OrderModal from './OrderModal.jsx'

export default function ProductCard({ product }) {
  const [ordering, setOrdering] = useState(false)
  const { name, image, description, weight, price, kbju, ingredients } = product

  return (
    <>
      <article className="product-card">
        <div className="product-card__media">
          <img src={image} alt={name} loading="lazy" />
          <span className="product-card__price-tag">{price}</span>
        </div>
        <div className="product-card__body">
          <h3>{name}</h3>
          <div className="product-card__weight">{weight}</div>
          <p className="product-card__desc">{description}</p>

          <div className="kbju">
            <div className="kbju__item">
              <span className="kbju__val">{kbju.calories}</span>
              <span className="kbju__label">Kcal</span>
            </div>
            <div className="kbju__item">
              <span className="kbju__val">{kbju.protein}g</span>
              <span className="kbju__label">Protein</span>
            </div>
            <div className="kbju__item">
              <span className="kbju__val">{kbju.fat}g</span>
              <span className="kbju__label">Fat</span>
            </div>
            <div className="kbju__item">
              <span className="kbju__val">{kbju.carbs}g</span>
              <span className="kbju__label">Carbs</span>
            </div>
          </div>
          <div className="kbju-caption">Per slice</div>

          <div className="ingredients">
            <b>Ingredients:</b> {ingredients}
          </div>

          <div className="product-card__footer">
            <button className="btn btn--primary btn--block" onClick={() => setOrdering(true)}>
              Pre-order
            </button>
          </div>
        </div>
      </article>

      {ordering && <OrderModal product={product} onClose={() => setOrdering(false)} />}
    </>
  )
}
