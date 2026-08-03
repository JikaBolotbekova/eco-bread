import { useState } from 'react'
import { Phone, MessageCircle, Send, User, MapPin, Clock } from 'lucide-react'

const PHONE_DISPLAY = '+996 709 000 757'
const PHONE_TEL = '+996709000757'
const PHONE_WA = '996709000757'

export default function Contacts() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Get in touch</span>
          <h1>We'd love to hear from you</h1>
          <p>Questions about an order, a class, or just curious about the starter — reach out any way that's easy for you.</p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container contact-grid">
          <div className="contact-card">
            <h3 style={{ marginBottom: 20 }}>Contact details</h3>

            <div className="contact-row">
              <div className="contact-row__icon"><User size={17} color="#6b5d4f" /></div>
              <div>
                <div className="contact-row__label">Owner</div>
                <div className="contact-row__value">Жылдыз Болотбековна</div>
              </div>
            </div>

            <div className="contact-row">
              <div className="contact-row__icon"><Phone size={17} color="#6b5d4f" /></div>
              <div>
                <div className="contact-row__label">Phone</div>
                <div className="contact-row__value">{PHONE_DISPLAY}</div>
              </div>
            </div>

            <div className="contact-row">
              <div className="contact-row__icon"><MapPin size={17} color="#6b5d4f" /></div>
              <div>
                <div className="contact-row__label">Bakery</div>
                <div className="contact-row__value">Bishkek, Kyrgyzstan</div>
              </div>
            </div>

            <div className="contact-row">
              <div className="contact-row__icon"><Clock size={17} color="#6b5d4f" /></div>
              <div>
                <div className="contact-row__label">Orders</div>
                <div className="contact-row__value">Pre-order only, 24h ahead</div>
              </div>
            </div>

            <div className="contact-quick-actions">
              <a className="btn btn--primary btn--block" href={`tel:${PHONE_TEL}`}>
                <Phone size={16} /> Call now
              </a>
              <a
                className="btn btn--olive btn--block"
                href={`https://wa.me/${PHONE_WA}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={16} /> WhatsApp
              </a>
              <a
                className="btn btn--outline btn--block"
                href={`https://t.me/+${PHONE_WA}`}
                target="_blank"
                rel="noreferrer"
              >
                <Send size={16} /> Telegram
              </a>
            </div>
          </div>

          <div>
            <div className="contact-card">
              <h3 style={{ marginBottom: 6 }}>Send a message</h3>
              <p style={{ marginBottom: 22 }}>For general questions — for bread pre-orders use the Products page, and for classes use Master Classes.</p>

              {sent ? (
                <div className="success-note">
                  Thank you, {form.name || 'friend'} — your message has been received. We'll get back to you at {form.phone || 'the number you provided'} shortly.
                </div>
              ) : (
                <form onSubmit={submit}>
                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="cname">Name</label>
                      <input id="cname" required value={form.name} onChange={update('name')} placeholder="Your name" />
                    </div>
                    <div className="form-field">
                      <label htmlFor="cphone">Phone</label>
                      <input id="cphone" required value={form.phone} onChange={update('phone')} placeholder="+996 700 000 000" />
                    </div>
                  </div>
                  <div className="form-field">
                    <label htmlFor="cmsg">Message</label>
                    <textarea id="cmsg" required value={form.message} onChange={update('message')} placeholder="How can we help?" />
                  </div>
                  <button type="submit" className="btn btn--primary btn--block">Send message</button>
                </form>
              )}
            </div>

            <div className="map-placeholder">
              <div className="map-placeholder__pin"><span><MapPin size={18} /></span></div>
              <div className="map-placeholder__label">Google Maps — Eco Bread Bakery, Bishkek</div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
