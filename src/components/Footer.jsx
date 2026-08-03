import { Link } from 'react-router-dom'
import { Instagram, Send, MessageCircle, Phone, MapPin, Wheat } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="footer__logo">
              <Wheat size={20} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 6 }} color="#c9a063" />
              Eco <em>Bread</em>
            </div>
            <p style={{ fontSize: 14, maxWidth: 260, color: 'rgba(246,240,228,0.6)' }}>
              Naturally fermented sourdough, baked in small batches — strictly to pre-order.
            </p>
            <div className="footer__social">
              <a href="#" aria-label="Instagram"><Instagram size={16} /></a>
              <a href="#" aria-label="Telegram"><Send size={16} /></a>
              <a href="#" aria-label="WhatsApp"><MessageCircle size={16} /></a>
            </div>
          </div>

          <div>
            <h5>Navigate</h5>
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/about">About</Link>
            <Link to="/master-classes">Master Classes</Link>
          </div>

          <div>
            <h5>Bakery</h5>
            <Link to="/products">Pre-order bread</Link>
            <Link to="/master-classes">Book a class</Link>
            <Link to="/contacts">Contact us</Link>
          </div>

          <div>
            <h5>Contact</h5>
            <a href="tel:+996709000757" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Phone size={14} /> +996 709 000 757
            </a>
            <span style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 0', fontSize: 14 }}>
              <MapPin size={14} /> Bishkek, Kyrgyzstan
            </span>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} Eco Bread. All rights reserved.</span>
          <span>Handmade sourdough, baked to order.</span>
        </div>
      </div>
    </footer>
  )
}
