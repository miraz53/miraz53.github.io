import { useState } from 'react'
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  CloudSun,
  Layers,
  Satellite,
  Waves,
} from 'lucide-react'
import AppLink from './AppLink'
import { ThemePatternSvg } from './ResearchVisuals'

function ThemeIcon({ type }) {
  if (type === 'climate') return <CloudSun size={21} strokeWidth={1.85} />
  if (type === 'satellite') return <Satellite size={21} strokeWidth={1.85} />
  if (type === 'hydrology') return <Waves size={21} strokeWidth={1.85} />
  return <Layers size={21} strokeWidth={1.85} />
}

export function ResearchThemesGrid({ interests }) {
  const [expandedId, setExpandedId] = useState(null)

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id))
  }

  return (
    <div className="interests-grid">
      {interests.map((item) => {
        const isExpanded = expandedId === item.id
        const gradClass = `grad-${item.gradient || 'teal'}`

        return (
          <article key={item.id} className={`card card-glow ri-card ${gradClass}`}>
            <div className="ri-card-header">
              <div className="icon-box">
                <ThemeIcon type={item.icon} />
              </div>
              <span className="ri-code-lg">{item.code}</span>
            </div>

            <div>
              <h3 className="card-title" style={{ marginBottom: '0.45rem' }}>
                {item.title}
              </h3>
              <p className="card-text">{item.description}</p>
            </div>

            <div className="ri-visual-wrap">
              <ThemePatternSvg type={item.icon} />
            </div>

            <div className="tag-list">
              {item.keywords.map((kw) => (
                <span key={kw} className="tech-tag">
                  {kw}
                </span>
              ))}
            </div>

            {isExpanded && item.extendedDetail && (
              <div className="ri-expand-panel">{item.extendedDetail}</div>
            )}

            <div className="project-card-actions" style={{ paddingTop: '0.65rem' }}>
              <button
                type="button"
                className="inline-link"
                style={{ border: 'none', background: 'none', padding: 0, cursor: 'pointer' }}
                onClick={() => toggleExpand(item.id)}
                aria-expanded={isExpanded}
              >
                {isExpanded ? (
                  <>
                    Hide Scope <ChevronUp size={15} />
                  </>
                ) : (
                  <>
                    Explore Scope &amp; Methods <ChevronDown size={15} />
                  </>
                )}
              </button>
              <AppLink to="/projects" className="inline-link">
                Related Projects <ArrowRight size={14} />
              </AppLink>
            </div>
          </article>
        )
      })}
    </div>
  )
}

export default function ResearchInterests({ interests }) {
  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-breadcrumb">
          <AppLink to="/" className="inline-link">Home</AppLink>
          <span aria-hidden="true">/</span>
          <span>Research Interests</span>
        </div>

        <div className="section-header">
          <span className="section-index">02 // RESEARCH DOMAINS</span>
          <h1 className="page-title">Core Research Interests</h1>
          <p className="section-subtitle">
            Interdisciplinary research themes connecting computational geoinformatics, CMIP6 climate
            projections, satellite remote sensing, hydrology, and soil biogeochemistry.
          </p>
        </div>

        <ResearchThemesGrid interests={interests} />
      </div>
    </section>
  )
}
