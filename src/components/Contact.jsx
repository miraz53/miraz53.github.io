import { useState } from 'react'
import { resolveAssetUrl } from '../utils/assetUrl'

export default function Contact({ profile }) {
  const [copied, setCopied] = useState(false)
  const activeSocials = profile.socialLinks.filter((item) => Boolean(item.url))

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-breadcrumb">
          <a href="#/" className="inline-link">Home</a>
          <span aria-hidden="true">/</span>
          <span>Contact</span>
        </div>

        <div className="contact-box card">
          <div className="contact-info">
            <span className="section-index">06 // CORRESPONDENCE</span>
            <h1 className="page-title">Contact for Graduate Research &amp; Collaboration</h1>
            <p className="body-text">
              I welcome inquiries from prospective Master&apos;s/Ph.D. supervisors, research labs,
              and interdisciplinary collaborators regarding Geoinformatics, Remote Sensing, and
              Climate-Soil modeling.
            </p>

            <div className="contact-emails">
              <div className="contact-line">
                <span className="mono-label">Primary Email</span>
                <a href={`mailto:${profile.email}`} className="inline-link">
                  {profile.email}
                </a>
              </div>
              <div className="contact-line">
                <span className="mono-label">University Email</span>
                <a href={`mailto:${profile.academicEmail}`} className="inline-link">
                  {profile.academicEmail}
                </a>
              </div>
              <div className="contact-line">
                <span className="mono-label">Location</span>
                <span className="body-text" style={{ margin: 0 }}>{profile.location}</span>
              </div>
            </div>
          </div>

          <div className="contact-actions">
            <button type="button" onClick={handleCopy} className="btn btn-primary">
              {copied ? 'Copied to Clipboard' : 'Copy Primary Email'}
            </button>
            <a
              href={resolveAssetUrl(profile.cvUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              Download Academic CV
            </a>

            <div className="quick-links">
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
                    {link.label} ↗
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
