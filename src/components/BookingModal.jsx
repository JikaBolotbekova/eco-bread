import { useState } from 'react'
import Modal from './Modal.jsx'

export default function BookingModal({ item, onClose }) {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', guests: 1, notes: '' })

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    // No backend is connected — this simulates a submitted registration.
    setSent(true)
  }

  return (
    <Modal onClose={onClose}>
      {sent ? (
        <>
          <h3 style={{ marginBottom: 6 }}>You're registered!</h3>
          <p style={{ marginBottom: 0 }}>
            Thanks, {form.name || 'friend'}. We've reserved {form.guests} spot{Number(form.guests) > 1 ? 's' : ''} in the{' '}
            {item.name}. We'll text {form.phone || 'you'} to confirm the date and time.
          </p>
          <button className="btn btn--olive btn--block" style={{ marginTop: 22 }} onClick={onClose}>
            Done
          </button>
        </>
      ) : (
        <>
          <div className="modal__top">
            <h3 style={{ marginBottom: 0 }}>Register: {item.name}</h3>
          </div>
          <p className="modal__subtitle">
            {item.duration} · Max {item.maxParticipants} participants · {item.price}
          </p>

          <form onSubmit={submit}>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="bname">Your name</label>
                <input id="bname" required value={form.name} onChange={update('name')} placeholder="Aidai" />
              </div>
              <div className="form-field">
                <label htmlFor="bphone">Phone</label>
                <input id="bphone" required value={form.phone} onChange={update('phone')} placeholder="+996 700 000 000" />
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="guests">Number of participants</label>
              <input
                id="guests"
                type="number"
                min="1"
                max={item.maxParticipants}
                value={form.guests}
                onChange={update('guests')}
              />
            </div>
            <div className="form-field">
              <label htmlFor="bnotes">Notes (optional)</label>
              <textarea id="bnotes" value={form.notes} onChange={update('notes')} placeholder="Allergies, preferred dates, etc." />
            </div>
            <button type="submit" className="btn btn--olive btn--block">
              Reserve my spot
            </button>
          </form>
        </>
      )}
    </Modal>
  )
}
