import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const siteUrl = 'https://mdmirazhossain.com'
const defaultOgImage = `${siteUrl}/assets/profile.jpeg`

const STATIC_SECTIONS = [
  {
    file: 'about.html',
    title: 'About & Academic Profile | MD. Miraz Hossain',
    description:
      'Academic background, credit metrics, Khulna University and Jahangirnagar University trajectory, and research themes.',
    priority: '0.85',
  },
  {
    file: 'research.html',
    title: 'Research Interests | MD. Miraz Hossain',
    description:
      'Core research themes in Climate-Edaphic Modeling, Remote Sensing, Watershed Hydrology, and Soil Biogeochemistry.',
    priority: '0.85',
  },
  {
    file: 'projects.html',
    title: 'Research & Projects | MD. Miraz Hossain',
    description:
      'Filterable research projects covering CMIP6 crop suitability, soil-water nutrients, urban heat risk, and watershed hydrology.',
    priority: '0.90',
  },
  {
    file: 'portfolio.html',
    title: 'Cartographic Portfolio | MD. Miraz Hossain',
    description:
      'Visual GIS and remote sensing map gallery featuring Sylhet ECA, Ispahani master plan, urban heat (UTFVI), GIZ climate risk, UAV/RTK, and M.Sc. research plates.',
    priority: '0.95',
  },
  {
    file: 'publications.html',
    title: 'Publications & Peer Review | MD. Miraz Hossain',
    description:
      'M.Sc. and B.Sc. theses, APA citations, and Springer Nature peer-review service.',
    priority: '0.85',
  },
  {
    file: 'experience.html',
    title: 'Professional Experience | MD. Miraz Hossain',
    description:
      'Chronological timeline across GPAD Ltd and Khulna University leadership appointments.',
    priority: '0.80',
  },
  {
    file: 'education.html',
    title: 'Education & Coursework | MD. Miraz Hossain',
    description:
      'M.Sc. in GIS for Environment and Development (JU) and B.Sc. in Soil, Water and Environment (KU).',
    priority: '0.80',
  },
  {
    file: 'skills.html',
    title: 'Technical Skills & Credentials | MD. Miraz Hossain',
    description:
      'ArcGIS Pro, QGIS, Google Earth Engine, R, Python, MaxEnt, soil assays, and certifications.',
    priority: '0.80',
  },
  {
    file: 'achievements.html',
    title: 'Achievements & Certifications | MD. Miraz Hossain',
    description:
      'Springer Nature reviewer certificate, Esri and World Bank EDGE credentials, and cartographic gallery.',
    priority: '0.75',
  },
  {
    file: 'contact.html',
    title: 'Contact | MD. Miraz Hossain',
    description:
      'Contact MD. Miraz Hossain for graduate research supervision, academic collaboration, and GIS projects.',
    priority: '0.75',
  },
]

function escapeHtmlAttr(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function escapeHtmlText(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function replaceOrThrow(html, regex, replacement, label) {
  if (!regex.test(html)) {
    throw new Error(`Expected meta tag not found in dist/index.html for ${label}`)
  }
  return html.replace(regex, replacement)
}

function buildHtmlFromTemplate(templateHtml, page) {
  let out = templateHtml
  const titleText = escapeHtmlText(page.title)
  const titleAttr = escapeHtmlAttr(page.title)
  const descAttr = escapeHtmlAttr(page.description)
  const canonicalAttr = escapeHtmlAttr(page.canonical)
  const imageAttr = escapeHtmlAttr(page.ogImage || defaultOgImage)

  out = replaceOrThrow(out, /<title>[\s\S]*?<\/title>/, `<title>${titleText}</title>`, 'title')
  out = replaceOrThrow(
    out,
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${descAttr}" />`,
    'meta description'
  )
  out = replaceOrThrow(
    out,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${canonicalAttr}" />`,
    'canonical'
  )
  out = replaceOrThrow(
    out,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${canonicalAttr}" />`,
    'og:url'
  )
  out = replaceOrThrow(
    out,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${titleAttr}" />`,
    'og:title'
  )
  out = replaceOrThrow(
    out,
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${descAttr}" />`,
    'og:description'
  )
  out = replaceOrThrow(
    out,
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image" content="${imageAttr}" />`,
    'og:image'
  )
  out = replaceOrThrow(
    out,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${titleAttr}" />`,
    'twitter:title'
  )
  out = replaceOrThrow(
    out,
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${descAttr}" />`,
    'twitter:description'
  )
  out = replaceOrThrow(
    out,
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:image" content="${imageAttr}" />`,
    'twitter:image'
  )

  return out
}

async function main() {
  const indexHtmlPath = path.join(distDir, 'index.html')
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error('dist/index.html does not exist. Run vite build first.')
  }

  const templateHtml = fs.readFileSync(indexHtmlPath, 'utf8')
  const dataModuleUrl = pathToFileURL(path.join(rootDir, 'src', 'data', 'data.js')).href
  const { portfolioData } = await import(dataModuleUrl)

  const pages = []

  for (const sec of STATIC_SECTIONS) {
    pages.push({
      relPath: sec.file,
      canonical: `${siteUrl}/${sec.file}`,
      title: sec.title,
      description: sec.description,
      ogImage: defaultOgImage,
      priority: sec.priority,
    })
  }

  for (const proj of portfolioData.projects || []) {
    const relPath = `projects/${proj.slug}.html`
    pages.push({
      relPath,
      canonical: `${siteUrl}/${relPath}`,
      title: `${proj.title} | MD. Miraz Hossain`,
      description: proj.summary,
      ogImage: proj.image ? `${siteUrl}/${proj.image.replace(/^\/+/, '')}` : defaultOgImage,
      priority: '0.80',
    })
  }

  for (const work of portfolioData.portfolioAtlas?.works || []) {
    const relPath = `portfolio/${work.id}.html`
    const leadPlate = work.images?.[0]?.src
    pages.push({
      relPath,
      canonical: `${siteUrl}/${relPath}`,
      title: `${work.title} | Portfolio | MD. Miraz Hossain`,
      description: `${work.creditOrg} — ${work.summary}`,
      ogImage: leadPlate ? `${siteUrl}/${leadPlate.replace(/^\/+/, '')}` : defaultOgImage,
      priority: '0.85',
    })
  }

  for (const page of pages) {
    const targetPath = path.join(distDir, page.relPath)
    fs.mkdirSync(path.dirname(targetPath), { recursive: true })
    const html = buildHtmlFromTemplate(templateHtml, page)
    fs.writeFileSync(targetPath, html, 'utf8')
  }

  const today = new Date().toISOString().slice(0, 10)
  const sitemapEntries = [
    {
      loc: `${siteUrl}/`,
      priority: '1.0',
    },
    ...pages.map((p) => ({
      loc: p.canonical,
      priority: p.priority,
    })),
  ]

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries
  .map(
    (entry) => `  <url>
    <loc>${escapeHtmlText(entry.loc)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8')
  fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), sitemapXml, 'utf8')

  console.log(`Generated ${pages.length} static .html pages and updated sitemap.xml (${sitemapEntries.length} URLs).`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
