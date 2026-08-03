import { useState } from 'react'
import Modal from './Modal.jsx'
import Stamp from './Stamp.jsx'

export default function OrderModal({ product, onClose }) {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', date: '', quantity: 1, notes: '' })

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    // No backend is connected — this simulates a submitted pre-order request.
    setSent(true)
  }

  return (
    <Modal onClose={onClose}>
      {sent ? (
        <>
          <h3 style={{ marginBottom: 6 }}>Pre-order received</h3>
          <p style={{ marginBottom: 0 }}>
            Thank you, {form.name || 'friend'}. We will call you at {form.phone || 'the number provided'} to confirm your{' '}
            {form.quantity}× {product.name} for pickup on {form.date || 'your requested date'}.
          </p>
          <button className="btn btn--primary btn--block" style={{ marginTop: 22 }} onClick={onClose}>
            Done
          </button>
        </>
      ) : (
        <>
          <div className="modal__top">
            <h3 style={{ marginBottom: 0 }}>Pre-order {product.name}</h3>
          </div>
          <p className="modal__subtitle">
            {product.weight} · {product.price}
          </p>
          <div style={{ marginBottom: 18 }}>
            <Stamp>Baked to order · 24h notice</Stamp>
          </div>

          <form onSubmit={submit}>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="name">Your name</label>
                <input id="name" required value={form.name} onChange={update('name')} placeholder="Aidai" />
              </div>
              <div className="form-field">
                <label htmlFor="phone">Phone</label>
                <input id="phone" required value={form.phone} onChange={update('phone')} placeholder="+996 700 000 000" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="date">Pickup date</label>
                <input id="date" type="date" required value={form.date} onChange={update('date')} />
              </div>
              <div className="form-field">
                <label htmlFor="qty">Quantity</label>
                <input id="qty" type="number" min="1" value={form.quantity} onChange={update('quantity')} />
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="notes">Notes (optional)</label>
              <textarea id="notes" value={form.notes} onChange={update('notes')} placeholder="Sliced, extra crusty, etc." />
            </div>
            <button type="submit" className="btn btn--primary btn--block">
              Confirm pre-order
            </button>
          </form>
        </>
      )}
    </Modal>
  )
}
