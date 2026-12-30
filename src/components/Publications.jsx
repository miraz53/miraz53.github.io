import { useMemo, useState } from 'react'
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  FileText,
  RotateCcw,
  Search,
} from 'lucide-react'
import AppLink from './AppLink'
import { resolveAssetUrl } from '../utils/assetUrl'

export default function Publications({ publications, peerReview, orcidUrl }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState('All')
  const [selectedYear, setSelectedYear] = useState('All')
  const [sortBy, setSortBy] = useState('newest')
  const [expandedId, setExpandedId] = useState(publications[0]?.id || null)
  const [copiedId, setCopiedId] = useState(null)

  const pubTypes = useMemo(() => {
    const set = new Set(publications.map((p) => p.type))
    return ['All', ...Array.from(set)]
  }, [publications])

  const pubYears = useMemo(() => {
    const set = new Set(publications.map((p) => String(p.year)))
    return ['All', ...Array.from(set).sort((a, b) => Number(b) - Number(a))]
  }, [publications])

  const filteredPublications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const list = publications.filter((pub) => {
      if (selectedType !== 'All' && pub.type !== selectedType) return false
      if (selectedYear !== 'All' && String(pub.year) !== selectedYear) return false
      if (!q) return true
      return [pub.title, pub.authors, pub.venue, pub.abstract, ...pub.keywords]
        .join(' ')
        .toLowerCase()
        .includes(q)
    })

    return [...list].sort((a, b) =>
      sortBy === 'oldest' ? a.year - b.year : b.year - a.year
    )
  }, [publications, searchQuery, selectedType, selectedYear, sortBy])

  const handleCopyCitation = async (pub) => {
    try {
      await navigator.clipboard.writeText(pub.apaCitation)
      setCopiedId(pub.id)
      setTimeout(() => setCopiedId(null), 2400)
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  }

  const resetFilters = () => {
    setSearchQuery('')
    setSelectedType('All')
    setSelectedYear('All')
    setSortBy('newest')
  }

  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-breadcrumb">
          <AppLink to="/" className="inline-link">Home</AppLink>
          <span aria-hidden="true">/</span>
          <span>Publications</span>
        </div>

        <div className="section-header">
          <span className="section-index">04 // SCHOLARLY OUTPUT &amp; PEER REVIEW</span>
          <h1 className="page-title">Publications, Theses &amp; Peer Review</h1>
          <p className="section-subtitle">
            Verified academic theses and journal peer-review contributions with expandable
            abstracts and one-click APA citations.
          </p>
        </div>

        <div className="card toolbar-panel">
          <div className="toolbar-top">
            <div className="search-input-wrap">
              <Search size={16} className="search-icon" />
              <input
                type="search"
                className="form-input search-input"
                placeholder="Search titles, authors, venues, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search publications and reports"
              />
            </div>

            <div className="filter-select-group">
              <select
                className="form-select"
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                aria-label="Filter by year"
              >
                {pubYears.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr === 'All' ? 'All Years' : yr}
                  </option>
                ))}
              </select>

              <select
                className="form-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort publications"
              >
                <option value="newest">Sort: Newest First</option>
                <option value="oldest">Sort: Oldest First</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div className="filter-group" role="tablist" aria-label="Filter by publication type">
              {pubTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  role="tab"
                  aria-selected={selectedType === type}
                  className={`filter-btn ${selectedType === type ? 'active' : ''}`}
                  onClick={() => setSelectedType(type)}
                >
                  {type}
                </button>
              ))}
            </div>

            {(searchQuery || selectedType !== 'All' || selectedYear !== 'All') && (
              <button type="button" onClick={resetFilters} className="btn btn-ghost btn-sm">
                <RotateCcw size={13} />
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="pub-layout">
          <div className="pub-list">
            {filteredPublications.length === 0 ? (
              <div className="card empty-state grad-cyan">
                <h2 className="card-title" style={{ marginBottom: '0.45rem' }}>
                  No Matching Scholarly Records
                </h2>
                <p className="card-text" style={{ marginBottom: '1rem' }}>
                  Clear your search query or type/year filters to display all records.
                </p>
                <button type="button" onClick={resetFilters} className="btn btn-primary btn-sm">
                  Reset Filters
                </button>
              </div>
            ) : (
              filteredPublications.map((pub) => {
                const isExpanded = expandedId === pub.id
                const isCopied = copiedId === pub.id

                return (
                  <article key={pub.id} className="card card-glow pub-card grad-ocean">
                    <div className="project-meta-top">
                      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                        <span className="mono-badge">
                          <BookOpen size={12} />
                          {pub.type}
                        </span>
                        <span
                          className={`mono-badge ${
                            pub.status === 'In Progress'
                              ? 'status-badge-active'
                              : 'status-badge-neutral'
                          }`}
                        >
                          {pub.status}
                        </span>
                      </div>
                      <span className="mono-date">{pub.dateLabel}</span>
                    </div>

                    <h2 className="card-title">{pub.title}</h2>
                    <p className="pub-authors">{pub.authors}</p>
                    <p className="pub-venue">{pub.venue}</p>

                    {isExpanded && (
                      <div className="ri-expand-panel">
                        <span className="mono-label">Abstract</span>
                        <p className="card-text" style={{ marginTop: '0.35rem' }}>
                          {pub.abstract}
                        </p>
                      </div>
                    )}

                    <div className="tag-list">
                      {pub.keywords.map((kw) => (
                        <span key={kw} className="tech-tag">
                          {kw}
                        </span>
                      ))}
                    </div>

                    <div className="pub-actions-row">
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => setExpandedId(isExpanded ? null : pub.id)}
                        aria-expanded={isExpanded}
                      >
                        {isExpanded ? (
                          <>
                            Hide Abstract <ChevronUp size={14} />
                          </>
                        ) : (
                          <>
                            Read Abstract <ChevronDown size={14} />
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => handleCopyCitation(pub)}
                      >
                        {isCopied ? <Check size={14} /> : <Copy size={14} />}
                        {isCopied ? 'Copied APA Citation' : 'Copy APA Citation'}
                      </button>

                      {pub.pdfUrl && (
                        <a
                          href={resolveAssetUrl(pub.pdfUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary btn-sm"
                        >
                          <FileText size={14} />
                          View PDF
                          <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                  </article>
                )
              })
            )}
          </div>

          <aside className="stack-list">
            <h2 className="subsection-heading" style={{ marginBottom: 0 }}>
              Academic Service &amp; Peer Review
            </h2>

            {peerReview.map((item) => (
              <article key={item.id} className="card card-glow review-card grad-emerald">
                <div className="project-meta-top">
                  <span className="mono-badge">
                    <Award size={12} />
                    {item.publisher}
                  </span>
                  <span className="mono-date">{item.year}</span>
                </div>
                <h3 className="card-title">{item.journal}</h3>
                <p className="project-role">
                  <strong>{item.role}</strong>
                </p>
                <p className="card-text" style={{ fontSize: '0.88rem' }}>
                  <strong>Reviewed Scope:</strong> {item.manuscriptTopic}
                </p>
                <p className="card-text">{item.focus}</p>

                {item.certificateUrl && (
                  <div style={{ paddingTop: '0.35rem' }}>
                    <a
                      href={resolveAssetUrl(item.certificateUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <FileText size={14} />
                      View Reviewer Certificate (PDF)
                      <ExternalLink size={13} />
                    </a>
                  </div>
                )}
              </article>
            ))}

            {orcidUrl && (
              <article className="card grad-indigo">
                <span className="mono-label">Researcher Identifier</span>
                <h3 className="card-title" style={{ marginTop: '0.35rem', marginBottom: '0.45rem' }}>
                  Verified ORCID Record
                </h3>
                <p className="card-text" style={{ marginBottom: '0.85rem' }}>
                  Track ongoing manuscripts, peer-review activity, and academic affiliations directly on ORCID.
                </p>
                <a
                  href={orcidUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-link mono-text"
                >
                  orcid.org/0009-0008-6268-1338
                  <ArrowUpRight size={14} />
                </a>
              </article>
            )}
          </aside>
        </div>
      </div>
    </section>
  )
}
