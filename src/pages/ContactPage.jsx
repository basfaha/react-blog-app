import { useState } from 'react'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit() {
    const { name, email, message } = form
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in all fields before submitting.')
      return
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  function handleReset() {
    setForm({ name: '', email: '', message: '' })
    setSubmitted(false)
  }

  return (
    <main className="page-wrapper">
      <h1 className="contact-header">Get in Touch</h1>
      <p className="contact-sub">
        Have a question, suggestion, or just want to say hello? Fill out the form below.
      </p>

      <div className="contact-card">
        {submitted ? (
          <div>
            <div className="contact-success">
              ✅ Thanks for reaching out, {form.name}! We'll get back to you at {form.email} soon.
            </div>
            <button
              className="contact-submit-btn"
              style={{ marginTop: '1.5rem' }}
              onClick={handleReset}
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <div className="contact-form">
            <div className="form-group">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Your full name"
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Write your message here…"
                value={form.message}
                onChange={handleChange}
              />
            </div>

            {error && (
              <p style={{ color: 'var(--accent-like)', fontSize: '0.87rem', fontStyle: 'italic' }}>
                {error}
              </p>
            )}

            <button className="contact-submit-btn" onClick={handleSubmit}>
              Send Message
            </button>
          </div>
        )}
      </div>
    </main>
  )
}
