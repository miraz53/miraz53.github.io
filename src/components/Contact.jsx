import { useState } from 'react'
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Send,
} from 'lucide-react'
import AppLink from './AppLink'
import { resolveAssetUrl } from '../utils/assetUrl'
import { GitHubGlyph, LinkedInGlyph } from './ResearchVisuals'

export default function Contact({ profile, contactConfig }) {
  const [copiedEmail, setCopiedEmail] = useState('')
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '', // honeypot anti-spam field
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [statusFeedback, setStatusFeedback] = useState(null)
  const [copiedDraft, setCopiedDraft] = useState(false)

  const activeSocials = profile.socialLinks.filter((item) => Boolean(item.url))

  const handleCopyEmail = async (email) => {
    try {
      await navigator.clipboard.writeText(email)
      setCopiedEmail(email)
      setTimeout(() => setCopiedEmail(''), 2400)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  const validate = () => {
    const next = {}
    if (!formState.name.trim()) next.name = 'Please enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!formState.subject.trim()) next.subject = 'Please provide an inquiry subject.'
    if (formState.message.trim().length < 15) {
      next.message = 'Please enter at least 15 characters describing your inquiry.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(formState.subject.trim())
    const body = encodeURIComponent(
      `Name: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\n${formState.message.trim()}`
    )
    return `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatusFeedback(null)

    if (formState.website) {
      return
    }

    if (!validate()) return

    if (contactConfig?.formEndpoint) {
      setSubmitting(true)
      try {
        const res = await fetch(contactConfig.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: formState.name.trim(),
            email: formState.email.trim(),
            subject: formState.subject.trim(),
            message: formState.message.trim(),
          }),
        })
        if (!res.ok) throw new Error('Submission service returned an error.')
        setStatusFeedback({
          type: 'success',
          text: 'Your inquiry was delivered via the configured form endpoint.',
        })
        setFormState({ name: '', email: '', subject: '', message: '', website: '' })
      } catch {
        setStatusFeedback({
          type: 'error',
          text: 'Direct form endpoint failed. Use "Open in Email App" below to send directly.',
        })
      } finally {
        setSubmitting(false)
      }
      return
    }

    // Static hosting mode: validate cleanly and launch the user's email client directly
    window.location.href = buildMailtoHref()
    setStatusFeedback({
      type: 'info',
      text: 'Opening your default email application with the pre-filled inquiry. If no email client opened, click "Copy Formatted Inquiry" below and email Mirazhossainedu@gmail.com directly.',
    })
  }

  const handleCopyFormattedInquiry = async () => {
    if (!validate()) return
    const formatted = `To: ${profile.email}\nSubject: ${formState.subject.trim()}\nFrom: ${formState.name.trim()} <${formState.email.trim()}>\n\n${formState.message.trim()}`
    try {
      await navigator.clipboard.writeText(formatted)
      setCopiedDraft(true)
      setTimeout(() => setCopiedDraft(false), 2600)
    } catch {
      window.location.href = buildMailtoHref()
    }
  }

  const renderSocialIcon = (id) => {
    if (id === 'linkedin') return <LinkedInGlyph size={14} />
    if (id === 'github') return <GitHubGlyph size={14} />
    if (id === 'email') return <Mail size={14} />
    return <Award size={14} />
  }

  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-breadcrumb">
          <AppLink to="/" className="inline-link">Home</AppLink>
          <span aria-hidden="true">/</span>
          <span>Contact</span>
        </div>

        <div className="section-header">
          <span className="section-index">08 // ACADEMIC CORRESPONDENCE</span>
          <h1 className="page-title">Contact &amp; Research Collaboration</h1>
          <p className="section-subtitle">
            Direct communication channels for prospective Master&apos;s/Ph.D. supervisors,
            admissions committees, geospatial teams, and international collaborators.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left Gradient Banner */}
          <aside className="contact-banner">
            <span className="mono-badge" style={{ background: 'rgba(255,255,255,0.14)', color: '#ffffff', borderColor: 'rgba(255,255,255,0.25)', marginBottom: '1rem' }}>
              Direct Academic Channels
            </span>

            <h2 className="section-title" style={{ marginBottom: '0.75rem' }}>
              Let&apos;s Connect on Geospatial &amp; Environmental Research
            </h2>
            <p className="body-text">
              Available for graduate research supervision discussions, spatial modeling
              collaborations, and environmental/climate data initiatives.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', margin: '1.5rem 0' }}>
              <div>
                <div className="mono-label">Primary Email</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap', marginTop: '0.2rem' }}>
                  <a href={`mailto:${profile.email}`} className="mono-text" style={{ color: '#5eead4', fontWeight: 600 }}>
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    className="quick-link-pill"
                    onClick={() => handleCopyEmail(profile.email)}
                  >
                    {copiedEmail === profile.email ? <Check size={12} /> : <Copy size={12} />}
                    {copiedEmail === profile.email ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              <div>
                <div className="mono-label">University Email</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap', marginTop: '0.2rem' }}>
                  <a href={`mailto:${profile.academicEmail}`} className="mono-text" style={{ color: '#93c5fd', fontWeight: 600 }}>
                    {profile.academicEmail}
                  </a>
                  <button
                    type="button"
                    className="quick-link-pill"
                    onClick={() => handleCopyEmail(profile.academicEmail)}
                  >
                    {copiedEmail === profile.academicEmail ? <Check size={12} /> : <Copy size={12} />}
                    {copiedEmail === profile.academicEmail ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              <div>
                <div className="mono-label">Location</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.2rem', fontSize: '0.92rem' }}>
                  <MapPin size={15} />
                  <span>{profile.location} ({profile.coordinates})</span>
                </div>
              </div>
            </div>

            <div className="quick-links" style={{ marginBottom: '1.5rem' }}>
              {activeSocials.map((link) => {
                const isExternal = link.url.startsWith('http')
                return (
                  <a
                    key={link.id}
                    href={link.url}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="quick-link-pill"
                  >
                    {renderSocialIcon(link.id)}
                    <span>{link.label}</span>
                    <ArrowUpRight size={12} />
                  </a>
                )
              })}
            </div>

            <a
              href={resolveAssetUrl(profile.cvUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <Download size={15} />
              Download Academic CV (PDF)
            </a>
          </aside>

          {/* Right Validated Inquiry Composer */}
          <div className="card grad-ocean">
            <h2 className="subsection-heading" style={{ marginBottom: '0.35rem' }}>
              Compose Academic or Project Inquiry
            </h2>
            <p className="card-text" style={{ marginBottom: '1.25rem', fontSize: '0.88rem' }}>
              {contactConfig?.formEndpoint
                ? 'Validated message submission directly to the configured endpoint.'
                : 'Validates your inquiry and opens your email client pre-addressed to Miraz (or lets you copy the formatted message).'}
            </p>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              {/* Spam protection honeypot */}
              <div className="honeypot-field" aria-hidden="true">
                <label htmlFor="contact-website">Leave empty</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formState.website}
                  onChange={(e) => setFormState({ ...formState, website: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-name" className="form-label">Full Name *</label>
                <input
                  id="contact-name"
                  type="text"
                  className="form-input"
                  placeholder="Prof. / Dr. / Colleague Name"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  required
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email" className="form-label">Email Address *</label>
                <input
                  id="contact-email"
                  type="email"
                  className="form-input"
                  placeholder="name@university.edu"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  required
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject" className="form-label">Subject *</label>
                <input
                  id="contact-subject"
                  type="text"
                  className="form-input"
                  placeholder="e.g., Graduate Research Opportunity / GIS Collaboration"
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  required
                />
                {errors.subject && <span className="form-error">{errors.subject}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">Message *</label>
                <textarea
                  id="contact-message"
                  rows={5}
                  className="form-textarea"
                  placeholder="Share research topic, supervision interest, or project details..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  required
                />
                {errors.message && <span className="form-error">{errors.message}</span>}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  <Send size={15} />
                  {submitting
                    ? 'Sending...'
                    : contactConfig?.formEndpoint
                      ? 'Send Inquiry'
                      : 'Open in Email App'}
                </button>

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCopyFormattedInquiry}
                >
                  {copiedDraft ? <Check size={15} /> : <Copy size={15} />}
                  {copiedDraft ? 'Inquiry Copied' : 'Copy Formatted Inquiry'}
                </button>
              </div>

              {statusFeedback && (
                <div className="form-notice" role="status">
                  {statusFeedback.text}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
