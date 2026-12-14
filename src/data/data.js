/**
 * Centralized Academic Portfolio Data
 * ---------------------------------------------------------------------------
 * Edit this file to update all text, research projects, publications,
 * experience, education, skills, and contact links without touching HTML/JSX.
 */

export const portfolioData = {
  profile: {
    name: 'MD. Miraz Hossain',
    shortName: 'Miraz Hossain',
    headline:
      "Prospective Master's Applicant & Researcher in Geoinformatics, Climate-Edaphic Modeling, and Environmental Science",
    location: 'Dhaka / Bogura, Bangladesh',
    email: 'Mirazhossainedu@gmail.com',
    academicEmail: 'miraz261156@msged.edu.bd',
    cvUrl: 'assets/cv.pdf',
    photoUrl: 'assets/profile.jpeg',
    summary:
      'Geospatial researcher with a B.Sc. (Hons.) in Soil, Water, and Environment from Khulna University and ongoing M.Sc. training in GIS for Environment and Development at Jahangirnagar University. My research integrates multi-nutrient soil constraints, satellite remote sensing (Google Earth Engine, Sentinel-2), and CMIP6 climate projections with machine learning (MaxEnt) to support climate-smart land use and hydrological resilience.',
    aboutParagraphs: [
      'My academic background bridges quantitative soil-water chemistry and advanced geospatial data science. During my undergraduate studies at Khulna University (162.0 credits), I conducted field and laboratory research quantifying NPK nutrient leaching losses and economic impacts in irrigated rice systems.',
      'Currently pursuing an M.Sc. in GIS for Environment and Development at Jahangirnagar University while working in Environmental, Disaster & Climate operations at GPAD Ltd, my research focuses on coupling high-resolution edaphic surfaces with downscaled CMIP6 climate scenarios to evaluate crop suitability and environmental vulnerability across South Asian drylands.',
    ],
    quickHighlights: [
      { label: 'Focus', value: 'GIS, Remote Sensing & SDM' },
      { label: 'Modeling', value: 'MaxEnt, CMIP6, EBK Kriging' },
      { label: 'Service', value: 'Peer Reviewer (Springer Nature)' },
    ],
    /**
     * Add your exact profile URLs below. Any item with an empty url ("")
     * is automatically hidden until you fill it in.
     */
    socialLinks: [
      {
        id: 'email',
        label: 'Email',
        url: 'mailto:Mirazhossainedu@gmail.com',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/miraz-hossain700/',
      },
      {
        id: 'github',
        label: 'GitHub',
        url: '', // e.g. 'https://github.com/your-username'
      },
      {
        id: 'orcid',
        label: 'ORCID',
        url: 'https://orcid.org/0009-0008-6268-1338',
      },
      {
        id: 'researchgate',
        label: 'ResearchGate',
        url: '', // e.g. 'https://www.researchgate.net/profile/Your-Name'
      },
    ],
  },

  researchInterests: [
    {
      id: 'climate-edaphic',
      code: 'RI-01',
      title: 'Climate-Edaphic Crop & Species Modeling',
      description:
        'Coupling downscaled CMIP6 climate ensembles (SSP2-4.5, SSP5-8.5) with interpolated soil nutrient constraints using MaxEnt and R spatial validation.',
    },
    {
      id: 'remote-sensing',
      code: 'RI-02',
      title: 'Remote Sensing & Land Use Dynamics',
      description:
        'Multi-temporal monitoring of ecologically critical zones, vegetation indices (NDVI, SAVI), and land surface temperature via Google Earth Engine and Sentinel/Landsat.',
    },
    {
      id: 'hydrogeology',
      code: 'RI-03',
      title: 'Hydrological & Watershed Assessment',
      description:
        'DEM-based catchment delineation, floodplain risk mapping, and GIS-integrated surface water quality assessment for climate-resilient water management.',
    },
    {
      id: 'soil-sustainability',
      code: 'RI-04',
      title: 'Soil Biogeochemistry & Nutrient Dynamics',
      description:
        'Geostatistical modeling (Empirical Bayesian Kriging) of N, P, K, SOC, and pH alongside empirical nutrient leaching evaluation in agricultural systems.',
    },
  ],

  projectCategories: [
    'All',
    'GIS & Spatial Analysis',
    'Research',
    'Field Assessment',
  ],

  projects: [
    {
      id: 'barind-cmip6-maxent',
      title:
        'Coupling Multi-Nutrient Soil Constraints with CMIP6 Scenarios for Dryland Crop Modeling',
      role: 'Principal M.Sc. Thesis Researcher',
      category: 'Research',
      timeline: '2026 – Present',
      institution: 'Jahangirnagar University (Barind Tract, AEZ 25–27)',
      summary:
        'Developing a 3-tier coupled suitability framework (Climate × Edaphic × Topography) at 30m resolution for Wheat, Maize, and Lentil across six drought-prone districts in northwestern Bangladesh.',
      methodology:
        'Interpolated SRDI soil metrics (N, P, K, SOC, pH, SMRC) via Empirical Bayesian Kriging in ArcGIS Pro; filtered CMIP6 multi-GCM bioclimatic predictors (VIF < 5, |r| < 0.75) and thinned occurrences (5 km) in R (spThin, usdm, ENMeval) before calibrating MaxEnt v3.4.4 with 10-fold spatial cross-validation.',
      outcome:
        'Produces 30m climate-smart agricultural zoning layers for 2050s and 2080s horizons (SSP2-4.5 & SSP5-8.5) and quantifies spatial uncertainty for DAE and BMDA planning.',
      tags: ['MaxEnt v3.4.4', 'R (ENMeval/spThin)', 'CMIP6', 'Google Earth Engine', 'EBK'],
      links: [],
    },
    {
      id: 'sylhet-eca-lulc',
      title: 'Sylhet Ecologically Critical Area (ECA) & LULC Change Mapping',
      role: 'GIS Analyst',
      category: 'GIS & Spatial Analysis',
      timeline: '2026',
      institution: 'GPAD Ltd · Sylhet Division, BD',
      image: 'assets/sylhet_eca_map.png',
      summary:
        'Executed multi-temporal Land Use / Land Cover (LULC) classification and mouza-level boundary cartography across Ecologically Critical Areas in Sylhet (Bichanakandi, Lalakhal, Sadapathor Bholaganj).',
      methodology:
        'Processed multi-decadal Landsat and Sentinel imagery (2000–2023) in Google Earth Engine, ArcGIS Pro, and QGIS to quantify transitions across vegetative cover, riverine stone beds, waterbodies, and settlements.',
      outcome:
        'Delivered publication-grade mouza map layouts and a technical GIS assessment report supporting ecological conservation planning.',
      tags: ['ArcGIS Pro', 'QGIS', 'Google Earth Engine', 'Landsat / Sentinel'],
      links: [
        { label: 'Technical Report (PDF)', url: 'assets/sada_pathor_report.pdf' },
      ],
    },
    {
      id: 'npk-leaching-thesis',
      title:
        'Leaching Loss of Nutrients (NPK) and Economic Valuation in Irrigated Rice',
      role: 'Undergraduate Thesis Researcher',
      category: 'Research',
      timeline: '2024 – 2025',
      institution: 'Khulna University (6.0-Credit B.Sc. Thesis)',
      summary:
        'Investigated vertical nutrient leaching dynamics (Nitrogen, Phosphorus, Potassium) under controlled irrigation regimes and quantified the associated farm-level economic fertilizer loss.',
      methodology:
        'Designed a 6-month experimental monitoring protocol involving periodic leachate collection, laboratory chemical assays for N, P, and K concentrations, and statistical comparison across irrigation schedules.',
      outcome:
        'Established empirical nutrient retention benchmarks linking irrigation management to fertilizer efficiency and groundwater protection.',
      tags: ['Soil Chemistry', 'Nutrient Assays', 'Experimental Design', 'Hydrology'],
      links: [],
    },
    {
      id: 'bogura-geology-survey',
      title: 'Bogura District Engineering & Geotechnical Soil Survey',
      role: 'Field & Spatial Data Analyst',
      category: 'Field Assessment',
      timeline: '2026',
      institution: 'GPAD Ltd · Bogura District, BD',
      image: 'assets/bogura_cover.png',
      summary:
        'Conducted geotechnical soil profile investigation and spatial data synthesis across Bogura District to support regional infrastructure and land-use engineering decisions.',
      methodology:
        'Integrated primary field soil sampling, laboratory texture and drainage classification, and spatial mapping of geotechnical parameters.',
      outcome:
        'Compiled an engineering-grade spatial survey report informing foundation suitability and regional drainage planning.',
      tags: ['Field Survey', 'Soil Profile Analysis', 'ArcGIS Pro', 'Geotechnical Mapping'],
      links: [
        { label: 'Survey Report (PDF)', url: 'assets/bogura_geology_survey.pdf' },
      ],
    },
  ],

  publications: [
    {
      id: 'msc-thesis-2026',
      type: 'Thesis Synopsis (In Progress)',
      year: '2026 – 2027',
      title:
        'Coupling Multi-Nutrient Soil Constraints with Downscaled CMIP6 Climate Scenarios for Predictive Crop Modeling in Drought-Prone Drylands',
      authors: 'Hossain, M. M. (Supervised by Prof. Dr. Tanjinul Hoque Mollah)',
      venue:
        'M.Sc. Thesis Research, Department of Geography & Environment, Jahangirnagar University',
      abstract:
        'Integrates SRDI edaphic surfaces (N, P, K, SOC, pH, SMRC) with multi-GCM CMIP6 SSP2-4.5/SSP5-8.5 projections using ENMeval-tuned MaxEnt models across AEZ 25–27.',
      tags: ['CMIP6', 'MaxEnt', 'Dryland Agriculture'],
      links: [],
    },
    {
      id: 'bsc-thesis-2025',
      type: 'Undergraduate Thesis',
      year: '2025',
      title:
        'Leaching Loss of Nutrients (NPK) and Associated Economic Loss From Rice Cultivation Under Irrigation',
      authors: 'Hossain, M. M. (Supervised by Prof. Dr. Md. Sanaul Islam)',
      venue:
        'B.Sc. (Hons.) Thesis (6.0 Credits), Soil, Water and Environment Discipline, Khulna University',
      abstract:
        'Experimental evaluation of Nitrogen, Phosphorus, and Potassium percolation losses under irrigated paddy regimes and corresponding economic cost modeling.',
      tags: ['Soil Fertility', 'Leaching Dynamics', 'Agronomy'],
      links: [],
    },
  ],

  peerReview: [
    {
      id: 'springer-mese-2026',
      journal: 'Modeling Earth Systems and Environment',
      publisher: 'Springer Nature',
      year: 'Jul 2026',
      role: 'Independent Peer Reviewer',
      focus:
        'Reviewed computational modeling research on CO₂-efficient strength prediction of low-carbon fly ash–slag geopolymers, auditing linear, non-linear, and ANN model validation and dataset replicability.',
      certificateUrl: 'assets/springer_reviewer.pdf',
    },
  ],

  experience: [
    {
      id: 'gpad-jr-officer',
      role: 'Jr. Officer – Environment, Disaster & Climate (Contract)',
      organization: 'Geo-Planning for Advanced Development (GPAD) Ltd',
      location: 'Dhaka, Bangladesh',
      period: 'Jul 2026 – Present',
      highlights: [
        'Conduct geospatial environmental impact monitoring, flood hazard mapping, and climate risk modeling using ArcGIS Pro and satellite datasets.',
        'Perform spatial vulnerability assessments to support regional disaster mitigation and sustainable infrastructure frameworks.',
        'Coordinate digital spatial survey workflows and deliver technical analytical reports for policy and planning stakeholders.',
      ],
    },
    {
      id: 'gpad-intern',
      role: 'Geographic Information Systems Analyst (Internship)',
      organization: 'Geo-Planning for Advanced Development (GPAD) Ltd',
      location: 'Dhaka, Bangladesh',
      period: 'Apr 2026 – Jul 2026',
      highlights: [
        'Executed spatial data processing, georeferencing, and multi-layered map production in ArcGIS Pro and QGIS for regional planning projects.',
        'Assisted field teams with digital survey operations, LULC classification, and spatial geodatabase management.',
      ],
    },
    {
      id: 'kuic-vp',
      role: 'Vice President (Previously Joint Secretary & Executive Member)',
      organization: 'Khulna University Innovation Club',
      location: 'Khulna, Bangladesh',
      period: 'Aug 2023 – Feb 2025',
      highlights: [
        'Directed 10+ research, innovation, and entrepreneurship seminars; helped the organization win Best Club of Khulna University (2023).',
        'Coordinated the IDEA Startup Campus University Activation Program and certificate lecture series engaging 50+ participants.',
      ],
    },
    {
      id: 'pedon-treasurer',
      role: 'Treasurer (Elected)',
      organization: 'PEDON — Soil, Water & Environment Welfare Organization',
      location: 'Khulna University',
      period: 'Feb 2022 – Nov 2024',
      highlights: [
        'Managed annual budgeting and transparent treasury reporting for student academic and welfare initiatives.',
        'Organized student skill-development workshops on GIS, motivation letter writing, and graduate study preparation.',
      ],
    },
  ],

  education: [
    {
      id: 'ju-msc',
      degree: 'M.Sc. in GIS for Environment and Development',
      institution: 'Jahangirnagar University',
      location: 'Savar, Dhaka, Bangladesh',
      period: 'Jan 2026 – Present (Expected 2027)',
      details:
        '42-credit graduate program covering GIS, Remote Sensing, Water Resources Management, Floodplain & Watershed GIS, Photogrammetry, Disaster Risk Modeling, and Geostatistics.',
    },
    {
      id: 'ku-bsc',
      degree: 'B.Sc. (Hons.) in Soil, Water and Environment',
      institution: 'Khulna University',
      location: 'Khulna, Bangladesh',
      period: '2020 – Jan 2025',
      details:
        '162.0 total credits (CGPA: 3.13 / 4.00). Specialization in Ecosystem Management, Soil Survey & Land Evaluation, Environmental Hydrology, and GIS/RS Applications.',
    },
  ],

  skills: [
    {
      category: 'Geospatial & Remote Sensing',
      items: [
        'ArcGIS Pro',
        'QGIS (SAGA / GRASS)',
        'Google Earth Engine',
        'ArcGIS Survey123',
        'Georeferencing & Digitization',
        'UTM / BTM Projections',
      ],
    },
    {
      category: 'Statistical & Predictive Modeling',
      items: [
        'MaxEnt v3.4.4',
        'R (ENMeval, spThin, usdm)',
        'Python (Spatial & Data Analysis)',
        'Empirical Bayesian Kriging (EBK)',
        'CMIP6 Downscaling & Ensembles',
        'VIF & Spatial Cross-Validation',
      ],
    },
    {
      category: 'Environmental & Field Methods',
      items: [
        'Soil Profile & Geotechnical Survey',
        'NPK & Soil Chemistry Assays',
        'Watershed & Floodplain Delineation',
        'Water Quality & LULC Assessment',
        'Scientific Peer Review',
        'Technical Reporting',
      ],
    },
  ],

  certifications: [
    {
      title: 'Geospatial Data Analysis & Management',
      issuer: 'Esri & BIM (World Bank EDGE Project)',
      date: 'May 2026',
    },
    {
      title: 'GIS for Climate Action',
      issuer: 'Esri Academy',
      date: 'Mar 2026',
    },
    {
      title: 'Going Places with Spatial Analysis',
      issuer: 'Esri Academy',
      date: 'Feb 2026',
    },
    {
      title: 'Foundations: Data, Data, Everywhere',
      issuer: 'Google',
      date: 'May 2025',
    },
  ],
}
