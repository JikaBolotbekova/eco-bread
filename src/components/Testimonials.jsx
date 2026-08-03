const REVIEWS = [
  {
    name: 'Aigerim T.',
    meta: 'Weekly customer',
    text: 'The classic sourdough ruined every other bread for me. The crust actually sings when you cut into it.',
  },
  {
    name: 'Nurlan B.',
    meta: 'Beginner class alumni',
    text: 'I came in not knowing what a starter was and left with my own — and a loaf I baked myself. Patient, hands-on teaching.',
  },
  {
    name: 'Dinara K.',
    meta: 'Pre-orders every Friday',
    text: 'Knowing it is baked fresh for me, not sitting on a shelf, makes such a difference. The rye is unmatched.',
  },
]

export default function Testimonials() {
  return (
    <div className="testimonials-grid">
      {REVIEWS.map((r) => (
        <div className="testimonial-card" key={r.name}>
          <div className="testimonial-card__stars">★★★★★</div>
          <p>"{r.text}"</p>
          <div className="testimonial-card__who">
            <div className="testimonial-card__avatar">{r.name.charAt(0)}</div>
            <div>
              <div className="testimonial-card__name">{r.name}</div>
              <div className="testimonial-card__meta">{r.meta}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
