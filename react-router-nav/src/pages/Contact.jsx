import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Contact.css'

export default function Contact() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.email.trim()) errs.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email'
    if (!form.message.trim()) errs.message = 'Message is required'
    return errs
  }

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    // Clear error on change
    if (errors[e.target.name]) setErrors(prev => ({ ...prev, [e.target.name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setSubmitted(true)
    // Programmatic navigation after form submit (with delay for UX)
    setTimeout(() => navigate('/'), 2500)
  }

  if (submitted) {
    return (
      <div className="page" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '70vh', textAlign: 'center' }}>
        <div className="success-icon">✅</div>
        <h2>Message sent!</h2>
        <p style={{ color: 'var(--text-muted)', margin: '12px 0' }}>
          Thanks for reaching out. Redirecting to home in 2 seconds…
        </p>
        <div className="redirect-note">
          Demonstrating <code>navigate('/')</code> after form submit
        </div>
      </div>
    )
  }

  return (
    <div className="page contact-page">
      <div className="fade-up">
        <span className="tag">Get in Touch</span>
        <h1>Contact Us</h1>
        <p style={{ color: 'var(--text-muted)', margin: '12px 0 40px', maxWidth: 480 }}>
          After submitting this form, <code style={{ color: 'var(--accent)' }}>useNavigate</code> redirects you to home — demonstrating programmatic navigation on form submit.
        </p>
      </div>

      <div className="contact-layout fade-up delay-1">
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <div className="form-group">
              <label>Your Name</label>
              <input
                type="text"
                name="name"
                placeholder="Golu Sen"
                value={form.name}
                onChange={handleChange}
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="golu@example.com"
                value={form.email}
                onChange={handleChange}
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>
          </div>
          <div className="form-group">
            <label>Subject</label>
            <select name="subject" value={form.subject} onChange={handleChange}>
              <option value="">Select a topic</option>
              <option value="order">Order Inquiry</option>
              <option value="support">Technical Support</option>
              <option value="feedback">Feedback</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea
              name="message"
              rows={5}
              placeholder="Write your message here…"
              value={form.message}
              onChange={handleChange}
              style={{ resize: 'vertical' }}
            />
            {errors.message && <span className="field-error">{errors.message}</span>}
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
              Send Message →
            </button>
            <button type="button" className="btn btn-outline" onClick={() => navigate(-1)}>
              Cancel
            </button>
          </div>
        </form>

        <div className="contact-sidebar">
          <div className="contact-info-card card">
            <h3>Get in touch</h3>
            <div className="contact-item"><span>📧</span><span>hello@nexstore.io</span></div>
            <div className="contact-item"><span>📞</span><span>+91 98765 43210</span></div>
            <div className="contact-item"><span>📍</span><span>Bhopal, MP, India</span></div>
          </div>
          <div className="nav-note card">
            <h4>🧭 Navigation Demo</h4>
            <ul>
              <li>Submit → <code>navigate('/')</code></li>
              <li>Cancel → <code>navigate(-1)</code></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
