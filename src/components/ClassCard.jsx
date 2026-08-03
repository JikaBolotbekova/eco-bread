import { useState } from 'react'
import { Clock, Users } from 'lucide-react'
import BookingModal from './BookingModal.jsx'

export default function ClassCard({ item }) {
  const [booking, setBooking] = useState(false)
  const { name, level, description, duration, maxParticipants, price, image } = item

  return (
    <>
      <article className="class-card">
        <div className="product-card__media" style={{ borderRadius: 'var(--radius-md)', marginBottom: 20 }}>
          <img src={image} alt={name} loading="lazy" style={{ borderRadius: 'var(--radius-md)' }} />
        </div>

        <div className="class-card__top">
          <div>
            <span className="class-card__level">{level}</span>
            <h3>{name}</h3>
          </div>
          <div className="class-card__price">{price}</div>
        </div>

        <p>{description}</p>

        <div className="class-card__meta">
          <div className="class-card__meta-item">
            Duration
            <span><Clock size={13} style={{ display: 'inline', marginRight: 5, verticalAlign: '-2px' }} />{duration}</span>
          </div>
          <div className="class-card__meta-item">
            Max participants
            <span><Users size={13} style={{ display: 'inline', marginRight: 5, verticalAlign: '-2px' }} />{maxParticipants}</span>
          </div>
        </div>

        <button className="btn btn--olive btn--block" onClick={() => setBooking(true)}>
          Book Class
        </button>
      </article>

      {booking && <BookingModal item={item} onClose={() => setBooking(false)} />}
    </>
  )
}
