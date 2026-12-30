/**
 * Centralized Academic Portfolio Data
 * ---------------------------------------------------------------------------
 * Single source of truth for profile metadata, research themes, projects,
 * publications, peer review, experience, education, skills, certifications,
 * and contact settings. Edit this file to update content across the site.
 */

export const portfolioData = {
  profile: {
    name: 'MD. Miraz Hossain',
    shortName: 'Miraz Hossain',
    designation: 'M.Sc. Researcher in GIS · Jr. Officer (Environment, Disaster & Climate)',
    headline:
      "Prospective Master's Applicant & Geospatial Researcher in Geoinformatics, Climate-Edaphic Modeling, and Environmental Science",
    location: 'Dhaka / Bogura, Bangladesh',
    coordinates: '23.8821° N, 90.2678° E',
    availability: 'Open to Graduate Research & International Collaborations',
    email: 'Mirazhossainedu@gmail.com',
    academicEmail: 'miraz261156@msged.edu.bd',
    cvUrl: 'assets/cv.pdf',
    photoUrl: 'assets/profile.jpeg',
    summary:
      'Geospatial and environmental researcher holding a B.Sc. (Hons.) in Soil, Water, and Environment from Khulna University and pursuing an M.Sc. in GIS for Environment and Development at Jahangirnagar University. My research couples multi-nutrient soil constraints with downscaled CMIP6 climate projections, Google Earth Engine remote sensing, and MaxEnt modeling to support climate-resilient land and water management.',
    aboutLead:
      'Bridging quantitative soil-water biogeochemistry with multi-scale spatial modeling, remote sensing, and environmental risk assessment.',
    aboutParagraphs: [
      'My academic foundation combines laboratory and field soil-water science with computational geoinformatics. During my 4-year B.Sc. (Hons.) degree in Soil, Water and Environment at Khulna University (162.0 total credits), I completed an experimental 6.0-credit thesis quantifying NPK nutrient leaching losses and farm-level economic impacts across irrigated paddy regimes.',
      'Currently pursuing a 42-credit M.Sc. in GIS for Environment and Development at Jahangirnagar University while serving as Jr. Officer (Environment, Disaster & Climate) at GPAD Ltd, my graduate thesis focuses on integrating high-resolution SRDI edaphic surfaces with downscaled CMIP6 climate ensembles using MaxEnt and R spatial validation across drought-prone South Asian drylands.',
      'Alongside applied spatial modeling for regional land-use and ecological conservation initiatives in Bangladesh, I actively serve the scholarly community as an independent peer reviewer for Springer Nature’s Modeling Earth Systems and Environment.',
    ],
    academicStats: [
      {
        id: 'bsc-credits',
        value: 162,
        decimals: 0,
        suffix: '',
        label: 'B.Sc. Academic Credits',
        sublabel: 'Khulna University (CGPA 3.13 / 4.00)',
        accent: 'indigo',
      },
      {
        id: 'msc-credits',
        value: 42,
        decimals: 0,
        suffix: ' Cr',
        label: 'M.Sc. GIS Curriculum',
        sublabel: 'Jahangirnagar University (In Progress)',
        accent: 'teal',
      },
      {
        id: 'projects-count',
        value: 7,
        decimals: 0,
        suffix: '',
        label: 'Research & GIS Projects',
        sublabel: 'Thesis, LULC, Hydrology & Field Surveys',
        accent: 'blue',
      },
      {
        id: 'themes-count',
        value: 4,
        decimals: 0,
        suffix: '',
        label: 'Core Research Themes',
        sublabel: 'Climate-Edaphic, RS, Hydrology & Soils',
        accent: 'emerald',
      },
    ],
    quickHighlights: [
      { label: 'Current M.Sc.', value: 'GIS for Environment & Development (JU)' },
      { label: 'B.Sc. Foundation', value: 'Soil, Water & Environment (KU)' },
      { label: 'Primary Stack', value: 'ArcGIS Pro, QGIS, GEE, R, MaxEnt' },
      { label: 'Academic Service', value: 'Peer Reviewer · Springer Nature' },
    ],
    socialLinks: [
      {
        id: 'email',
        label: 'Email',
        handle: 'Mirazhossainedu@gmail.com',
        url: 'mailto:Mirazhossainedu@gmail.com',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'in/miraz-hossain700',
        url: 'https://www.linkedin.com/in/miraz-hossain700/',
      },
      {
        id: 'github',
        label: 'GitHub',
        handle: 'github.com/miraz53',
        url: 'https://github.com/miraz53',
      },
      {
        id: 'orcid',
        label: 'ORCID',
        handle: '0009-0008-6268-1338',
        url: 'https://orcid.org/0009-0008-6268-1338',
      },
      {
        id: 'researchgate',
        label: 'ResearchGate',
        handle: '',
        url: '', // Add your ResearchGate profile URL when available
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
      extendedDetail:
        'Evaluates spatial discrepancies between macro-climatic suitability envelopes and micro-edaphic limitations (N, P, K, SOC, pH, and moisture retention). Incorporates spatial thinning (spThin), multicollinearity filtering (VIF < 5), ENMeval AICc parameter tuning, and multi-GCM uncertainty quantification for 2050s and 2080s agricultural zoning.',
      keywords: ['CMIP6', 'SSP2-4.5 / SSP5-8.5', 'MaxEnt v3.4.4', 'ENMeval', 'spThin', 'R'],
      gradient: 'indigo',
      icon: 'climate',
    },
    {
      id: 'remote-sensing',
      code: 'RI-02',
      title: 'Remote Sensing & Land Use Dynamics',
      description:
        'Multi-temporal ecological monitoring, NDVI, SAVI, land surface temperature, Google Earth Engine, Sentinel, and Landsat.',
      extendedDetail:
        'Applies cloud-scale satellite image processing in Google Earth Engine and multi-spectral optical/thermal analysis (Landsat 8/9 Band 10 LST, Sentinel-2, ESA WorldCover) to track multi-decadal Land Use/Land Cover transitions in Ecologically Critical Areas and urban heat islands.',
      keywords: ['Google Earth Engine', 'Sentinel-2', 'Landsat 8/9', 'NDVI / SAVI', 'LST', 'LULC'],
      gradient: 'cyan',
      icon: 'satellite',
    },
    {
      id: 'hydrogeology',
      code: 'RI-03',
      title: 'Hydrological & Watershed Assessment',
      description:
        'DEM-based catchment delineation, floodplain risk mapping, and GIS-integrated surface water quality assessment.',
      extendedDetail:
        'Integrates 30m digital elevation models (Copernicus DEM, SRTM) with terrain analysis to delineate drainage networks, flow accumulation paths, groundwater recharge zones, and flood hazard vulnerability across rural and urban watersheds.',
      keywords: ['Watershed Delineation', 'Flood Hazard', 'SRTM / Copernicus DEM', 'Recharge Zones', 'WQI'],
      gradient: 'ocean',
      icon: 'hydrology',
    },
    {
      id: 'soil-sustainability',
      code: 'RI-04',
      title: 'Soil Biogeochemistry & Nutrient Dynamics',
      description:
        'Geostatistical modeling of N, P, K, SOC, and pH, including empirical nutrient leaching evaluation.',
      extendedDetail:
        'Combines laboratory chemical assays and geotechnical soil profiling with Empirical Bayesian Kriging (EBK) to map continuous 30m soil constraint surfaces and assess vertical nutrient percolation losses under irrigated agro-ecosystems.',
      keywords: ['EBK Kriging', 'NPK Leaching', 'Soil Organic Carbon', 'Soil pH', 'SRDI Profiles'],
      gradient: 'emerald',
      icon: 'soil',
    },
  ],

  projectCategories: ['All', 'GIS & Spatial Analysis', 'Research', 'Field Assessment'],

  projects: [
    {
      id: 'barind-cmip6-maxent',
      slug: 'barind-cmip6-maxent',
      title:
        'Coupling Multi-Nutrient Soil Constraints with CMIP6 Scenarios for Dryland Crop Modeling',
      role: 'Principal M.Sc. Thesis Researcher',
      category: 'Research',
      status: 'In Progress',
      year: 2026,
      timeline: '2026 – Present',
      institution: 'Department of Geography & Environment, Jahangirnagar University',
      supervisor: 'Prof. Dr. Tanjinul Hoque Mollah, PhD (Supervisor)',
      supervisorUrl: 'https://juniv.edu/teachers/emon',
      studyArea:
        'Barind Tract (AEZ 25: Level Barind, AEZ 26: High Barind, AEZ 27: North-Eastern Barind) across Rajshahi, Naogaon, Chapainawabganj, Dinajpur, Joypurhat, and Bogura, Bangladesh',
      featured: true,
      gradient: 'indigo',
      summary:
        'Developing a 3-tier coupled spatial suitability index (CSI = P_climate × P_edaphic × P_topography) at 30m resolution for Wheat, Maize, and Lentil across drought-prone northwestern Bangladesh.',
      researchQuestion:
        'How does explicitly coupling spatially interpolated multi-nutrient soil constraints (N, P, K, SOC, pH, SMRC) with downscaled CMIP6 climate projections alter suitability accuracy and projected area shifts compared to climate-only crop models?',
      objectives: [
        'Generate continuous 30m edaphic constraint grids (N, P, K, SOC, pH, Moisture Retention) using Empirical Bayesian Kriging.',
        'Project downscaled CMIP6 bioclimatic shifts under SSP2-4.5 and SSP5-8.5 for the 2050s (2041–2060) and 2080s (2071–2100).',
        'Calibrate and tune MaxEnt v3.4.4 models via ENMeval AICc optimization with 5 km spatial thinning and 10-fold spatial cross-validation.',
        'Quantify spatial suitability gain/loss (ΔA) and multi-GCM ensemble uncertainty for climate-smart crop zoning.',
      ],
      methodology:
        'Spatially thinned DAE crop coordinates (5 km threshold, spThin in R); filtered multicollinearity via Pearson |r| < 0.75 and VIF < 5 (usdm); interpolated SRDI soil metrics via Empirical Bayesian Kriging in ArcGIS Pro; coupled MaxEnt climate probabilities with fuzzy edaphic and Copernicus 30m terrain layers.',
      dataSources: [
        'SRDI Soil Profile Datasets (Upazila Nirdeshika)',
        'WorldClim v2.1 & CHELSA CMIP6 (EC-Earth3-Veg, GFDL-ESM4, MPI-ESM1-2-HR)',
        'Copernicus 30m DEM & Sentinel-2 (NDVI, SAVI via GEE)',
        'DAE Crop Occurrence GPS Records',
      ],
      tools: ['MaxEnt v3.4.4', 'R (ENMeval, spThin, usdm)', 'ArcGIS Pro', 'Google Earth Engine', 'QGIS'],
      findings:
        'Research synopsis finalized; model calibration and multi-GCM ensemble uncertainty analysis are currently underway targeting ROC/AUC > 0.85 and TSS > 0.65 benchmarks.',
      links: [],
    },
    {
      id: 'sylhet-eca-lulc',
      slug: 'sylhet-eca-lulc',
      title: 'Sylhet Ecologically Critical Area (ECA) & LULC Change Mapping',
      role: 'Geographic Information Systems Analyst',
      category: 'GIS & Spatial Analysis',
      status: 'Completed',
      year: 2026,
      timeline: '2026',
      institution: 'Geo-Planning for Advanced Development (GPAD) Ltd',
      supervisor: 'GPAD Geospatial Planning Division',
      studyArea:
        'Ecologically Critical Areas of Sylhet Division (Bichanakandi, Lalakhal, and Sadapathor Bholaganj), Bangladesh',
      featured: true,
      gradient: 'emerald',
      image: 'assets/sylhet_eca_map.png',
      summary:
        'Executed multi-temporal Land Use / Land Cover (LULC) classification and mouza-level boundary cartography across Ecologically Critical Areas in Sylhet from 2000 to 2023.',
      researchQuestion:
        'How have vegetative cover, riverine stone beds, surface waterbodies, and human settlements shifted across Sylhet’s Ecologically Critical Areas over 2000–2023?',
      objectives: [
        'Delineate official mouza-level boundaries within ecologically sensitive riverine corridors.',
        'Quantify multi-decadal LULC transitions using cloud-free Landsat and Sentinel time series.',
        'Produce high-resolution cartographic plates and a formal GIS assessment report.',
      ],
      methodology:
        'Acquired and preprocessed multi-temporal Landsat and Sentinel imagery (2000–2023) in Google Earth Engine; conducted supervised LULC classification and post-classification change detection; designed publication-grade mouza map layouts in ArcGIS Pro and QGIS.',
      dataSources: [
        'Landsat & Sentinel Multi-Spectral Archive (2000–2023)',
        'Mouza Boundary Cadastral Layers',
      ],
      tools: ['ArcGIS Pro', 'QGIS', 'Google Earth Engine', 'Landsat', 'Sentinel-2'],
      findings:
        'Delivered spatial change inventories and cartographic mouza outputs documenting riverine corridor alterations and settlement encroachment to inform ECA conservation management.',
      links: [
        { label: 'Technical GIS Report (PDF)', url: 'assets/sada_pathor_report.pdf' },
      ],
    },
    {
      id: 'npk-leaching-thesis',
      slug: 'npk-leaching-thesis',
      title: 'Leaching Loss of Nutrients (NPK) and Associated Economic Loss in Irrigated Rice',
      role: 'Undergraduate Thesis Researcher',
      category: 'Research',
      status: 'Completed',
      year: 2025,
      timeline: '2024 – 2025',
      institution: 'Soil, Water and Environment Discipline, Khulna University (6.0-Credit Thesis)',
      supervisor: 'Prof. Dr. Md. Sanaul Islam (Thesis Supervisor)',
      studyArea: 'Controlled Irrigated Paddy Experimental Plots, Khulna University, Bangladesh',
      featured: false,
      gradient: 'teal',
      summary:
        'Investigated vertical Nitrogen, Phosphorus, and Potassium leaching dynamics across controlled irrigation regimes over a 6-month experimental trial and quantified farm-level economic fertilizer losses.',
      researchQuestion:
        'To what extent do irrigation regimes accelerate vertical NPK nutrient percolation losses in rice soils, and what is the resulting economic penalty to agricultural input efficiency?',
      objectives: [
        'Measure periodic leachate concentrations of Nitrogen (N), Phosphorus (P), and Potassium (K).',
        'Compare nutrient retention differences across distinct irrigation water depths and schedules.',
        'Estimate equivalent fertilizer monetary losses per hectare under standard paddy management.',
      ],
      methodology:
        'Executed a 6-month field-to-laboratory experimental monitoring workflow involving systematic leachate sampling, wet-chemistry laboratory determination of N, P, and K concentrations, and comparative statistical valuation.',
      dataSources: [
        'Primary Leachate Water Samples (6-Month Trial)',
        'Laboratory Soil & Water Chemical Assay Logs',
      ],
      tools: ['Experimental Design', 'NPK Chemical Assays', 'Soil Hydrology', 'Statistical Analysis'],
      findings:
        'Established empirical nutrient percolation benchmarks connecting excessive irrigation percolation to preventable NPK loss and unnecessary fertilizer expenditure.',
      links: [],
    },
    {
      id: 'bogura-geology-survey',
      slug: 'bogura-geology-survey',
      title: 'Bogura District Engineering & Geotechnical Soil Survey',
      role: 'Field & Spatial Data Analyst',
      category: 'Field Assessment',
      status: 'Completed',
      year: 2026,
      timeline: '2026',
      institution: 'Geo-Planning for Advanced Development (GPAD) Ltd',
      supervisor: 'GPAD Geotechnical & Spatial Assessment Team',
      studyArea: 'Bogura District, Rajshahi Division, Bangladesh',
      featured: false,
      gradient: 'ocean',
      summary:
        'Contributed to a district-scale geotechnical soil profile investigation and spatial synthesis evaluating soil texture, drainage regimes, and foundation suitability metrics.',
      researchQuestion:
        'How do subsurface soil profiles and surface drainage characteristics vary across Bogura District for infrastructure and land-use engineering planning?',
      objectives: [
        'Collect and verify field borehole/soil profile logs and geotechnical observations.',
        'Map spatial distribution of soil texture, drainage patterns, and engineering constraints.',
      ],
      methodology:
        'Integrated field soil sampling and laboratory physical characterization with spatial vector/raster overlays in ArcGIS Pro to synthesize district-wide engineering suitability zones.',
      dataSources: [
        'GPAD Primary Field Soil & Geological Logs',
        'District Administrative & Drainage Layers',
      ],
      tools: ['ArcGIS Pro', 'Field Soil Survey', 'Laboratory Soil Classification', 'Cartography'],
      findings:
        'Compiled an engineering-grade district geological survey report supporting infrastructure siting and drainage mitigation planning.',
      links: [
        { label: 'Geological Survey Report (PDF)', url: 'assets/bogura_geology_survey.pdf' },
      ],
    },
    {
      id: 'georef-map-digitization',
      slug: 'georef-map-digitization',
      title: 'Precision Georeferencing & Archival Map Digitization',
      role: 'Geographic Information Systems Analyst',
      category: 'GIS & Spatial Analysis',
      status: 'Completed',
      year: 2026,
      timeline: '2026',
      institution: 'Geo-Planning for Advanced Development (GPAD) Ltd',
      supervisor: 'GPAD Cartography & GIS Unit',
      studyArea: 'Regional Municipal & Cadastral Archives, Bangladesh',
      featured: false,
      gradient: 'violet',
      image: 'assets/raw_scanned_map.jpg',
      summary:
        'Performed precision spatial rectification, CRS transformation (BTM/UTM), and vector topology digitization to convert physical archival maps into analysis-ready GIS layers.',
      researchQuestion:
        'How can distorted historical paper cartographic archives be rectified within minimal RMSE tolerances into topologically clean enterprise geodatabases?',
      objectives: [
        'Establish ground control points (GCPs) to rectify scanned physical maps into BTM/UTM projections.',
        'Digitize vector parcels, drainage, and infrastructure with strict topology rules.',
      ],
      methodology:
        'Applied spline and polynomial spatial transformations in ArcGIS Pro and QGIS with coordinate verification, followed by multi-layer vector digitization and attribute schema standardization.',
      dataSources: ['Physical Archival Cartographic Scans', 'Reference Satellite Basemaps'],
      tools: ['ArcGIS Pro', 'QGIS', 'Spatial Rectification', 'UTM / BTM Projections'],
      findings:
        'Converted legacy scanned maps into topologically validated vector feature classes ready for urban planning and land-acquisition workflows.',
      links: [],
    },
    {
      id: 'athens-heat-risk-index',
      slug: 'athens-heat-risk-index',
      title: 'Athens Urban Heat Risk Index (HRI) Multi-Criteria Mapping',
      role: 'Geospatial Analyst (Climate Action Training)',
      category: 'GIS & Spatial Analysis',
      status: 'Completed',
      year: 2026,
      timeline: 'Mar 2026',
      institution: 'Esri Academy — GIS for Climate Action',
      supervisor: 'Esri Climate Action Curriculum',
      studyArea: 'Athens Metropolitan Postcodes, Greece',
      featured: false,
      gradient: 'indigo',
      summary:
        'Constructed a composite multi-criteria Heat Risk Index across Athens postcodes combining Landsat 8 thermal bands, tree canopy deficits, and demographic density to prioritize urban greening.',
      researchQuestion:
        'Which urban postcodes in Athens face the highest compound thermal exposure and vegetation deficit requiring priority green-infrastructure interventions?',
      objectives: [
        'Derive Land Surface Temperature (LST) from Landsat 8 Band 10 thermal imagery.',
        'Quantify neighborhood tree canopy deficits using ESA WorldCover.',
        'Integrate demographic vulnerability layers using Arcade expressions in ArcGIS Pro.',
      ],
      methodology:
        'Normalized thermal, canopy deficit, and 2024 population density rasters to postcode polygons; authored custom Arcade scoring expressions in ArcGIS Pro 3.6 to rank spatial heat risk.',
      dataSources: ['Landsat 8 (Band 10 Thermal)', 'ESA WorldCover', '2024 Population Density Layers'],
      tools: ['ArcGIS Pro 3.6', 'Arcade', 'Landsat 8', 'ESA WorldCover'],
      findings:
        'Identified priority high-density, low-canopy urban postcodes showing compounded surface heat anomalies for targeted cooling interventions.',
      links: [],
    },
    {
      id: 'atrai-punarbhaba-hydro',
      slug: 'atrai-punarbhaba-hydro',
      title: 'Atrai–Punarbhaba Hydrological Delineation & Recharge Zoning',
      role: 'Spatial Hydrologist (GIS Training)',
      category: 'Field Assessment',
      status: 'Completed',
      year: 2026,
      timeline: 'Feb 2026',
      institution: 'Esri Academy — Going Places with Spatial Analysis',
      supervisor: 'Spatial Analysis Applied Project',
      studyArea: 'Atrai–Punarbhaba Basin, Barind Tract, Northwestern Bangladesh',
      featured: false,
      gradient: 'cyan',
      summary:
        'Delineated sub-catchments and surface runoff networks from SRTM 30m DEM to identify groundwater recharge opportunities and rural road flood resilience priorities.',
      researchQuestion:
        'Where do surface runoff pathways and catchment convergence zones intersect rural infrastructure in the semi-arid Barind Tract?',
      objectives: [
        'Generate hydrologically conditioned flow direction, flow accumulation, and stream order networks.',
        'Identify candidate groundwater recharge depressions and drainage bottlenecks.',
      ],
      methodology:
        'Executed sink-fill, flow direction, flow accumulation, and watershed delineation workflows on 30m SRTM elevation data in ArcMap 10.8 / ArcGIS Spatial Analyst.',
      dataSources: ['USGS EarthExplorer SRTM 30m DEM'],
      tools: ['ArcMap 10.8', 'Spatial Analyst', 'SRTM 30m DEM', 'Watershed Hydrology'],
      findings:
        'Produced catchment basin boundaries and runoff path maps supporting groundwater recharge node siting and rural road drainage resilience.',
      links: [],
    },
  ],

  publications: [
    {
      id: 'msc-thesis-2026',
      type: 'Thesis Synopsis',
      status: 'In Progress',
      year: 2026,
      dateLabel: '2026 – 2027 (Expected)',
      title:
        'Coupling Multi-Nutrient Soil Constraints with Downscaled CMIP6 Climate Scenarios for Predictive Crop Modeling in Drought-Prone Drylands',
      authors: 'Hossain, M. M. (Supervised by Prof. Dr. Tanjinul Hoque Mollah)',
      venue:
        'M.Sc. Thesis Research Synopsis, Department of Geography and Environment, Jahangirnagar University',
      abstract:
        'Drought-prone agricultural systems in the Barind Tract (AEZ 25–27) face dual threats from hydrothermal shifts and soil nutrient constraints. This study introduces a 3-Tier Coupled Suitability Index (CSI) integrating 30m Empirical Bayesian Kriging soil grids (N, P, K, SOC, pH, SMRC) from SRDI with downscaled CMIP6 multi-GCM projections (SSP2-4.5 and SSP5-8.5 for 2050s and 2080s) in ENMeval-tuned MaxEnt models for Wheat, Maize, and Lentil.',
      keywords: ['CMIP6', 'MaxEnt v3.4.4', 'Edaphic Constraints', 'Barind Tract', 'Spatial Cross-Validation'],
      apaCitation:
        'Hossain, M. M. (2026). Coupling multi-nutrient soil constraints with downscaled CMIP6 climate scenarios for predictive crop modeling in drought-prone drylands [Master’s thesis synopsis]. Department of Geography and Environment, Jahangirnagar University.',
      pdfUrl: '',
      externalUrl: '',
    },
    {
      id: 'bsc-thesis-2025',
      type: 'Undergraduate Thesis',
      status: 'Completed',
      year: 2025,
      dateLabel: 'January 2025',
      title:
        'Leaching Loss of Nutrients (NPK) and Associated Economic Loss From Rice Cultivation Under Irrigation',
      authors: 'Hossain, M. M. (Supervised by Prof. Dr. Md. Sanaul Islam)',
      venue:
        'B.Sc. (Hons.) Thesis (6.0 Credits), Soil, Water and Environment Discipline, Khulna University',
      abstract:
        'A 6-month experimental investigation quantifying vertical percolation losses of Nitrogen, Phosphorus, and Potassium across controlled paddy irrigation treatments and translating nutrient losses into farm-level economic impacts.',
      keywords: ['Soil Fertility', 'NPK Leaching', 'Irrigated Rice', 'Nutrient Economics'],
      apaCitation:
        'Hossain, M. M. (2025). Leaching loss of nutrients (NPK) and associated economic loss from rice cultivation under irrigation [Undergraduate thesis]. Soil, Water and Environment Discipline, Khulna University.',
      pdfUrl: '',
      externalUrl: '',
    },
  ],

  peerReview: [
    {
      id: 'springer-mese-2026',
      journal: 'Modeling Earth Systems and Environment',
      publisher: 'Springer Nature',
      year: 'Jul 2026',
      role: 'Independent Peer Reviewer',
      manuscriptTopic:
        'CO₂-efficient strength prediction of low-carbon fly ash–slag geopolymers for environmental and material applications',
      focus:
        'Evaluated comparative computational modeling architectures (Linear, Non-linear, Inverse, and Artificial Neural Network models), verified mathematical formulations for CO₂ emission savings, and audited dataset replicability.',
      certificateUrl: 'assets/springer_reviewer.pdf',
    },
  ],

  experience: [
    {
      id: 'gpad-jr-officer',
      role: 'Jr. Officer – Environment, Disaster & Climate',
      employmentType: 'Contract',
      organization: 'Geo-Planning for Advanced Development (GPAD) Ltd',
      location: 'Dhaka, Bangladesh · On-site',
      period: 'Jul 2026 – Present',
      isCurrent: true,
      summary:
        'Leading geospatial environmental assessment, climate risk modeling, and disaster vulnerability mapping across regional development projects in Bangladesh.',
      responsibilities: [
        'Conduct geospatial environmental impact monitoring, flood hazard mapping, and climate risk modeling using ArcGIS Pro and multi-temporal satellite imagery.',
        'Perform spatial vulnerability assessments and disaster mitigation analyses supporting sustainable infrastructure and emergency management frameworks.',
        'Collaborate with multidisciplinary engineering and planning teams on digital spatial survey design and technical analytical reporting.',
      ],
      achievements: [
        'Promoted from GIS Analyst Intern to Jr. Officer within 3 months based on spatial modeling and reporting deliverables.',
      ],
    },
    {
      id: 'gpad-intern',
      role: 'Geographic Information Systems Analyst',
      employmentType: 'Internship',
      organization: 'Geo-Planning for Advanced Development (GPAD) Ltd',
      location: 'Dhaka, Bangladesh · On-site',
      period: 'Apr 2026 – Jul 2026',
      isCurrent: false,
      summary:
        'Executed spatial data processing, georeferencing, LULC classification, and multi-layered cartographic production for urban and environmental planning.',
      responsibilities: [
        'Executed geospatial data processing, map production, and spatial rectification using ArcGIS Pro and QGIS for regional development and land-acquisition initiatives.',
        'Assisted field survey teams with digital spatial data collection, LULC classification, and enterprise geodatabase management.',
        'Applied spatial modeling and dataset visualization to support technical GIS assessment reports (Sylhet ECA & Bogura Geological Survey).',
      ],
      achievements: [
        'Delivered production mouza-level ECA cartography and geotechnical spatial syntheses for client engineering reports.',
      ],
    },
    {
      id: 'kuic-vp',
      role: 'Vice President (Previously Joint Secretary & Executive Committee Member)',
      employmentType: 'University Leadership',
      organization: 'Khulna University Innovation Club',
      location: 'Khulna, Bangladesh',
      period: 'Aug 2023 – Feb 2025',
      isCurrent: false,
      summary:
        'Directed student innovation programming, academic seminar series, and national campus entrepreneurship activations at Khulna University.',
      responsibilities: [
        'Planned and organized 10+ seminars and workshops on innovation, research communication, and entrepreneurship.',
        'Led the Innovation & Entrepreneurship Lecture Series and Certificate Course engaging 50+ participants.',
        'Coordinated the STARTUP CAMPUS University Activation Program by iDEA alongside the Needle Innovation Challenge, increasing participant engagement by 25%.',
      ],
      achievements: [
        'Contributed to the organization being recognized as Best Club of Khulna University in 2023.',
      ],
    },
    {
      id: 'pedon-treasurer',
      role: 'Treasurer (Elected) · Previously Sports Secretary & Executive Member',
      employmentType: 'Academic Welfare Organization',
      organization: 'PEDON — Soil, Water & Environment Discipline Welfare Organization',
      location: 'Khulna University',
      period: 'Feb 2022 – Nov 2024',
      isCurrent: false,
      summary:
        'Managed disciplinary student welfare budgeting, sponsorship accounting, and peer academic skill-development workshops.',
      responsibilities: [
        'Maintained transparent treasury accounting, sponsorship records, and annual budgeting processes.',
        'Organized student skill-development sessions covering GIS fundamentals, motivation letter writing, CV grooming, and graduate study abroad preparation.',
      ],
      achievements: [
        'Elected by discipline peers to oversee financial governance and student academic mentoring.',
      ],
    },
  ],

  education: [
    {
      id: 'ju-msc',
      degree: 'M.Sc. in GIS for Environment and Development',
      department: 'Department of Geography and Environment',
      institution: 'Jahangirnagar University',
      location: 'Savar, Dhaka-1342, Bangladesh',
      period: 'Jan 2026 – Present',
      status: 'In Progress · 42 Credit Program',
      isCurrent: true,
      details:
        'Graduate coursework and thesis research integrating geographic information systems, satellite remote sensing, watershed hydrology, disaster risk management, photogrammetry, and geostatistics.',
      highlights: [
        'Thesis Focus: Coupling multi-nutrient soil constraints with downscaled CMIP6 climate scenarios in the Barind Tract (AEZ 25–27).',
        'Applied Research: Water quality assessment and urban/regional environmental monitoring via GEE and ArcGIS Pro.',
      ],
      coursework: [
        { code: 'MSGED 504', title: 'Fundamentals of Geographic Information System (GIS)', credits: '3.0 Cr', status: 'Completed' },
        { code: 'MSGED 505', title: 'Fundamentals of Remote Sensing (RS)', credits: '3.0 Cr', status: 'Completed' },
        { code: 'MSGED 510', title: 'Research Techniques', credits: '3.0 Cr', status: 'Completed' },
        { code: 'MSGED 511', title: 'Water Resources Planning and Management', credits: '3.0 Cr', status: 'Completed' },
        { code: 'MSGED 519', title: 'GIS in Flood Plain and Watershed Management', credits: '3.0 Cr', status: 'Completed' },
        { code: 'MSGED 506', title: 'Fundamentals of Photogrammetry', credits: '3.0 Cr', status: 'Completed' },
        { code: 'MSGED 512', title: 'GIS in Disaster Risk Analysis and Management', credits: '3.0 Cr', status: 'Completed' },
        { code: 'MSGED 528', title: 'GIS and RS for Rural Development Planning', credits: '3.0 Cr', status: 'Completed' },
        { code: 'MSGED 532', title: 'Advanced Methods in Remote Sensing', credits: '3.0 Cr', status: 'Completed' },
        { code: 'MSGED 535', title: 'Acquisition and Processing of RS Data', credits: '3.0 Cr', status: 'Completed' },
        { code: 'MSGED 502', title: 'Principles of Environment', credits: '3.0 Cr', status: 'In Progress' },
        { code: 'MSGED 531', title: 'Advanced Methods in GIS', credits: '3.0 Cr', status: 'In Progress' },
        { code: 'MSGED 500', title: 'Research Project / Dissertation', credits: '6.0 Cr', status: 'In Progress' },
      ],
    },
    {
      id: 'ku-bsc',
      degree: 'B.Sc. (Hons.) in Soil, Water and Environment',
      department: 'Soil, Water and Environment Discipline, Life Science School',
      institution: 'Khulna University',
      location: 'Khulna, Bangladesh',
      period: '2020 – Jan 2025',
      status: 'Completed · 162.0 Credits · CGPA 3.13 / 4.00',
      isCurrent: false,
      details:
        'Comprehensive 4-year undergraduate training spanning soil survey and land evaluation, soil conservation, problem soils of Bangladesh, environmental chemistry, hydrology, and GIS/RS applications.',
      highlights: [
        'Completed 6.0-credit Honors Thesis on NPK nutrient leaching losses and economic impact in irrigated rice.',
        'Core specialization in Ecosystem Management, Sustainable Land Use, and Environmental Hydrology.',
      ],
      coursework: [],
    },
  ],

  skills: [
    {
      id: 'gis-spatial',
      category: 'GIS & Geospatial Analysis',
      icon: 'map',
      gradient: 'indigo',
      summary: 'Enterprise geodatabase design, cartography, topology, and spatial multicriteria modeling.',
      items: [
        'ArcGIS Pro (3.6)',
        'QGIS (SAGA / GRASS)',
        'ArcMap 10.8',
        'ArcGIS Survey123',
        'Georeferencing & Digitization',
        'UTM / BTM Projections',
      ],
    },
    {
      id: 'remote-sensing',
      category: 'Remote Sensing & Earth Observation',
      icon: 'satellite',
      gradient: 'cyan',
      summary: 'Multi-spectral image classification, spectral indices, and cloud-based EO workflows.',
      items: [
        'Google Earth Engine (GEE)',
        'Landsat 8/9 (Thermal LST)',
        'Sentinel-2 Multi-Spectral',
        'ESA WorldCover',
        'NDVI / SAVI / NDWI',
        'LULC Change Detection',
      ],
    },
    {
      id: 'climate-sdm',
      category: 'Climate & Ecological Modeling',
      icon: 'thermometer',
      gradient: 'blue',
      summary: 'Downscaled GCM climate scenarios and presence-only species/crop distribution modeling.',
      items: [
        'MaxEnt v3.4.4',
        'CMIP6 (SSP2-4.5 / SSP5-8.5)',
        'WorldClim v2.1 / CHELSA',
        'ENMeval (AICc Tuning)',
        '10-Fold Spatial Cross-Validation',
        'ROC/AUC & TSS Validation',
      ],
    },
    {
      id: 'programming-geostats',
      category: 'Programming & Geostatistics',
      icon: 'code',
      gradient: 'violet',
      summary: 'Reproducible spatial pipelines, multicollinearity filtering, and kriging interpolation.',
      items: [
        'R (spThin, usdm, ENMeval)',
        'Python (Data & Spatial Science)',
        'Empirical Bayesian Kriging (EBK)',
        'VIF & Pearson Filtering',
        'Arcade Expressions',
      ],
    },
    {
      id: 'soil-hydro',
      category: 'Soil Science & Hydrology',
      icon: 'droplets',
      gradient: 'emerald',
      summary: 'Field soil surveys, wet-chemistry nutrient assays, and watershed terrain delineation.',
      items: [
        'Soil Profile & Geotechnical Survey',
        'NPK & Soil Chemistry Assays',
        'Watershed & Floodplain Delineation',
        'SRTM / Copernicus 30m DEM',
        'Water Quality & Drought Assessment',
      ],
    },
    {
      id: 'academic-methods',
      category: 'Research & Scientific Communication',
      icon: 'book',
      gradient: 'teal',
      summary: 'Experimental design, scholarly peer review, cartographic reporting, and teamwork.',
      items: [
        'Scientific Peer Review',
        'Research Methodology',
        'Technical GIS Reporting',
        'Project Coordination',
        'English (B2 Upper Intermediate)',
      ],
    },
  ],

  achievements: [
    {
      id: 'springer-reviewer-cert',
      category: 'Academic Recognition',
      title: 'Peer Reviewer Certificate — Modeling Earth Systems and Environment',
      issuer: 'Springer Nature',
      date: 'Jul 2026',
      description:
        'Recognized for peer-reviewing computational research on CO₂-efficient strength prediction of low-carbon fly ash–slag geopolymers (Linear, Non-linear, Inverse, and ANN frameworks).',
      previewImage: '',
      pdfUrl: 'assets/springer_reviewer.pdf',
      credentialUrl: '',
    },
    {
      id: 'esri-edge-2026',
      category: 'Training',
      title: 'Geospatial Data Analysis & Management',
      issuer: 'Esri & BIM (World Bank EDGE Project)',
      date: 'May 2026',
      description:
        'Intensive 14-day applied training covering enterprise geodatabase architecture, coordinate projection systems, and precision map digitization in ArcGIS Pro.',
      previewImage: '',
      pdfUrl: '',
      credentialUrl: '',
    },
    {
      id: 'esri-geoapps-2026',
      category: 'Certification',
      title: 'Make an Impact with Modern Geo Apps',
      issuer: 'Esri Academy',
      date: 'Apr – May 2026',
      description:
        'Applied MOOC training focused on publishing interactive web mapping applications and narrative spatial experiences in ArcGIS Online.',
      previewImage: '',
      pdfUrl: '',
      credentialUrl: '',
    },
    {
      id: 'esri-climate-2026',
      category: 'Certification',
      title: 'GIS for Climate Action',
      issuer: 'Esri Academy',
      date: 'Mar 2026',
      description:
        '6-week training covering urban Heat Risk Index modeling, deforestation monitoring, and climate hazard vulnerability analysis.',
      previewImage: '',
      pdfUrl: '',
      credentialUrl:
        'https://www.esri.com/training/TrainingRecord/Certificate/miraz201353/696f24086c797c1db220e880/-360',
    },
    {
      id: 'esri-spatial-2026',
      category: 'Certification',
      title: 'Going Places with Spatial Analysis',
      issuer: 'Esri Academy',
      date: 'Feb 2026',
      description:
        'Location intelligence certification covering weighted spatial suitability overlays, watershed delineation, and recharge zone analysis.',
      previewImage: '',
      pdfUrl: '',
      credentialUrl:
        'https://www.esri.com/training/TrainingRecord/Certificate/miraz201353/696f1cce900c5f58f21d9a51/-360',
    },
    {
      id: 'google-data-2025',
      category: 'Certification',
      title: 'Foundations: Data, Data, Everywhere',
      issuer: 'Google (Credential ID: MGVKU2HNQHEO)',
      date: 'May 2025',
      description:
        'Foundational data analytics training covering structured data workflows, analytical questioning, and spreadsheet/database organization.',
      previewImage: '',
      pdfUrl: '',
      credentialUrl: '',
    },
    {
      id: 'kuic-best-club-2023',
      category: 'Leadership Award',
      title: 'Best Club of Khulna University (Executive Leadership Team)',
      issuer: 'Khulna University',
      date: '2023',
      description:
        'Awarded to Khulna University Innovation Club following 10+ innovation seminars and campus startup initiatives organized during executive leadership tenure.',
      previewImage: '',
      pdfUrl: '',
      credentialUrl: '',
    },
  ],

  references: [
    {
      name: 'Professor Dr. Md. Sanaul Islam',
      role: 'Discipline Head & Professor (B.Sc. Thesis Supervisor)',
      affiliation: 'Soil, Water and Environment Discipline, Khulna University',
      email: 'msislam@swe.ku.ac.bd',
    },
    {
      name: 'Md. Sadiqul Amin',
      role: 'Associate Professor & Student Advisor',
      affiliation: 'Soil, Water and Environment Discipline, Khulna University',
      email: 'sadiq@swe.ku.ac.bd',
    },
  ],

  contactConfig: {
    // Optional: Add a verified Formspree/Web3Forms endpoint URL to enable direct HTTP submission.
    // When empty, the contact form validates inputs and opens a pre-filled email draft or copies formatted text.
    formEndpoint: '',
  },

  portfolioAtlas: {
    pdfUrl: 'assets/geospatial_portfolio.pdf',
    categories: [
      'All',
      'Sylhet ECA',
      'Master Plan & Urban',
      'Climate & GIZ',
      'UAV & Infrastructure',
      'M.Sc. Thesis & ML',
      'Hydrology & Esri',
    ],
    works: [
      {
        id: 'sylhet-eca-mouza',
        title: 'Sylhet 8-Site ECA — BS Mouza & 100m Statutory Buffers',
        category: 'Sylhet ECA',
        crs: 'EPSG:32646',
        gradient: 'emerald',
        subtitle: 'Cadastral Plot Superimposition & DoE Buffer Zoning',
        summary:
          'Plot-level Bangladesh Survey (BS) Mouza overlays with mandatory 100 m statutory buffers across Lala Khal (289 plots / 317.66 acres) and Sada Pathor–Bholaganj ECAs.',
        tools: ['QGIS', 'ArcGIS Pro', 'GNSS Boundary', 'Python'],
        images: [
          {
            plate: 'Plate 001',
            caption: 'Lala Khal ECA — BS Mouza & 100m Statutory Buffer Map (9 Mouzas, 289 Plots)',
            src: 'assets/portfolio/map_001_sylhet_mouza.jpg',
          },
          {
            plate: 'Plate 008',
            caption: 'Sada Pathor–Bholaganj ECA — Kalairag BS Mouza Cadastral Sheet',
            src: 'assets/portfolio/map_008_sylhet_mouza.jpg',
          },
        ],
      },
      {
        id: 'sylhet-eca-temporal-lulc',
        title: 'Sylhet ECA — Multi-Year Satellite Change & LULC',
        category: 'Sylhet ECA',
        crs: 'EPSG:32646',
        gradient: 'teal',
        subtitle: '2002–2025 Riverbed Dynamics & Land-Cover Digitization',
        summary:
          'Multi-epoch satellite tracking of Sari River channel migration, sediment bar shifts, and 6-class digitized baseline LULC across Sylhet Ecologically Critical Areas.',
        tools: ['Google Earth Historical', 'ArcGIS Pro', 'QGIS', 'LULC'],
        images: [
          {
            plate: 'Plate 009',
            caption: 'Lala Khal — Multi-Year Temporal Satellite Change (2002–2025)',
            src: 'assets/portfolio/map_009_sylhet_temporal.jpg',
          },
          {
            plate: 'Plate 017',
            caption: 'Lala Khal ECA — Digitized Land Use / Land Cover Classification',
            src: 'assets/portfolio/map_017_sylhet_lulc.jpg',
          },
        ],
      },
      {
        id: 'sylhet-eca-survey',
        title: 'Sylhet ECA — Field Sampling & Boundary Realignment',
        category: 'Sylhet ECA',
        crs: 'EPSG:32646',
        gradient: 'cyan',
        subtitle: 'Crushing, Soil/Water, FGD & Gazette Demarcation',
        summary:
          'Georeferenced stone-crushing, soil/water sampling, and community FGD points paired with tentative vs. final statutory ECA boundary realignment verification.',
        tools: ['GNSS Survey', 'ArcGIS Pro', 'Boundary Audit'],
        images: [
          {
            plate: 'Plate 051',
            caption: 'Sada Pathor–Bholaganj — Crushing, Soil/Water & FGD Survey Map',
            src: 'assets/portfolio/map_051_sylhet_survey.jpg',
          },
          {
            plate: 'Plate 055',
            caption: 'Shah Arefin Tila — Tentative vs. Final Statutory ECA Demarcation',
            src: 'assets/portfolio/map_055_sylhet_survey.jpg',
          },
        ],
      },
      {
        id: 'ispahani-master-plan',
        title: 'Ispahani Abashon — Integrated Master Plan & Flood GIS',
        category: 'Master Plan & Urban',
        crs: 'EPSG:32646',
        gradient: 'ocean',
        subtitle: '46.5-Acre Land-Use Allocation & 100-Yr Flood Modeling',
        summary:
          'Master plan zoning across 295 plots integrated with F0–F4 flood hazard classes (+5.85 m PWD 100-yr HFL), UAV orthomosaics, and Shitalakshya River hydrology.',
        tools: ['ArcGIS Pro', 'UAV Orthomosaic', 'CAD Integration', 'Flood HFL'],
        images: [
          {
            plate: 'Plate 038',
            caption: 'Proposed Land Use & Land Cover Master Plan Budget (295 Plots, 46.53 Acres)',
            src: 'assets/portfolio/map_038_ispahani.jpg',
          },
          {
            plate: 'Plate 041',
            caption: 'Flood Hazard & Inundation Map (F0–F4 Classes & 100-Yr HFL)',
            src: 'assets/portfolio/map_041_ispahani.jpg',
          },
        ],
      },
      {
        id: 'chapai-utfvi-greenblue',
        title: 'Chapainawabganj — Urban Heat (UTFVI) & Green-Blue GIS',
        category: 'Master Plan & Urban',
        crs: 'EPSG:32645',
        gradient: 'indigo',
        subtitle: '30m Landsat Thermal Variance & Ward Green-Blue Audit',
        summary:
          'Landsat C02 T1 L2 Urban Thermal Field Variance Index (UTFVI) and 10m Sentinel-2 indices paired with ward-level rooftop garden, green, and blue space inventories.',
        tools: ['Google Earth Engine', 'Landsat 8/9', 'Sentinel-2', 'ArcGIS Pro'],
        images: [
          {
            plate: 'Plate 057',
            caption: 'Chapainawabganj — 30m UTFVI Urban Thermal Variance Map',
            src: 'assets/portfolio/map_057_chapai.jpg',
          },
          {
            plate: 'Plate 063',
            caption: 'Chapainawabganj — Composite Green-Blue & Rooftop Garden Map',
            src: 'assets/portfolio/map_063_chapai.jpg',
          },
        ],
      },
      {
        id: 'giz-climate-health',
        title: 'GIZ INCLUDE — Climate-Smart Agriculture & Dengue Risk',
        category: 'Climate & GIZ',
        crs: 'EPSG:3857',
        gradient: 'emerald',
        subtitle: 'Charghat & Sirajganj Municipal Risk & Advisory GIS',
        summary:
          'Thematic planning cartography for GIZ INCLUDE mapping 1,252 ha climate-smart agricultural zoning, AWS sensor nodes, and 18 urban dengue/chikungunya hotspots.',
        tools: ['ArcGIS Pro', 'Spatial Hotspots', 'Climate Advisory GIS'],
        images: [
          {
            plate: 'Plate 078',
            caption: 'WP2: Charghat Climate-Smart Agriculture Advisory (1,252 ha & AWS Sensors)',
            src: 'assets/portfolio/map_078_giz.jpg',
          },
          {
            plate: 'Plate 079',
            caption: 'WP3: Charghat Dengue & Chikungunya Risk Hotspots (18 Clusters)',
            src: 'assets/portfolio/map_079_giz.jpg',
          },
        ],
      },
      {
        id: 'ccc-uav-rtk',
        title: 'Chattogram City Corporation — 21-Canal UAV & RTK Grid',
        category: 'UAV & Infrastructure',
        crs: 'EPSG:4326',
        gradient: 'blue',
        subtitle: '131 Drone Flight Grids & 299 GNSS/RTK Control Stations',
        summary:
          'UAV photogrammetry planning across 21 urban drainage canals in Chattogram featuring 131 ~1 km² flight grids, airspace buffers, and 299 GNSS/RTK ground control stations.',
        tools: ['UAV Flight Planning', 'GNSS / RTK', 'ArcGIS Pro'],
        images: [
          {
            plate: 'Plate 082',
            caption: 'CCC Drone Survey Flight Plan — 131 ~1 km² Grids & Airspace Buffers',
            src: 'assets/portfolio/map_082_ccc.jpg',
          },
          {
            plate: 'Plate 083',
            caption: 'CCC Ground Control Point (GCP) Distribution — 299 GNSS/RTK Stations',
            src: 'assets/portfolio/map_083_ccc.jpg',
          },
        ],
      },
      {
        id: 'regional-rpda-catchment',
        title: 'Regional Urban Extension & 40 km Service Catchment GIS',
        category: 'UAV & Infrastructure',
        crs: 'EPSG:32645 / 46',
        gradient: 'violet',
        subtitle: 'Rangpur Development Authority (119 Mouzas) & Sakhipur Catchment',
        summary:
          'Regional planning cartography covering RpDA’s 28,337.86-acre proposed extension across 4 upazilas alongside a 5,026.5 km² 40 km multi-district service catchment model.',
        tools: ['ArcGIS Pro', 'Network & Buffer GIS', 'BBS Demographics'],
        images: [
          {
            plate: 'Plate 084',
            caption: 'RpDA Proposed Extension Area — 119 Mouzas (28,337.86 Acres, Rangpur)',
            src: 'assets/portfolio/map_084_regional.jpg',
          },
          {
            plate: 'Plate 091',
            caption: 'Sakhipur 40 km Radius Service Catchment (5,026.5 km², 24 Upazilas)',
            src: 'assets/portfolio/map_091_regional.jpg',
          },
        ],
      },
      {
        id: 'msc-barind-cmip6-soil',
        title: 'M.Sc. Thesis — Barind CMIP6 Climate & SoilGrids Modeling',
        category: 'M.Sc. Thesis & ML',
        crs: 'EPSG:32645',
        gradient: 'indigo',
        subtitle: 'Downscaled SSP2-4.5/5-8.5 Projections & 0–30 cm Soil Constraints',
        summary:
          'M.Sc. thesis spatial predictor suite coupling downscaled CMIP6 multi-GCM temperature/rainfall anomalies (2050s & 2080s) with SoilGrids v2.0 SOC and pH constraints.',
        tools: ['CMIP6', 'WorldClim / CHELSA', 'SoilGrids v2.0', 'Python / R'],
        images: [
          {
            plate: 'Plate 101',
            caption: 'CMIP6 SSP2-4.5 (2050s) Downscaled Temperature & Rainfall Anomalies',
            src: 'assets/portfolio/map_101_ju_thesis.jpg',
          },
          {
            plate: 'Plate 105',
            caption: 'SoilGrids v2.0 — 0–30 cm Soil Organic Carbon & Soil pH Predictors',
            src: 'assets/portfolio/map_105_ju_thesis.jpg',
          },
        ],
      },
      {
        id: 'bogura-rf-gee',
        title: 'Bogura Upazila — Random Forest ML & Sentinel-2 Indices',
        category: 'M.Sc. Thesis & ML',
        crs: 'EPSG:32645',
        gradient: 'teal',
        subtitle: 'Cloud-Scale Supervised ML Classification & Urban NDBI',
        summary:
          'End-to-end Google Earth Engine supervised Random Forest LULC classification paired with 10m Sentinel-2 spectral indices (NDVI, NDBI, BSI, MNDWI) across Bogura.',
        tools: ['Google Earth Engine', 'Random Forest ML', 'Sentinel-2 SR', 'ArcGIS Pro'],
        images: [
          {
            plate: 'Plate 114',
            caption: 'Bogura Upazila — GEE Supervised Random Forest LULC Classification',
            src: 'assets/portfolio/map_114_ju_rs.jpg',
          },
          {
            plate: 'Plate 117',
            caption: 'Bogura Sadar — Sentinel-2 NDBI Built-Up & Urban Density',
            src: 'assets/portfolio/map_117_ju_rs.jpg',
          },
        ],
      },
      {
        id: 'barind-sde-bfast',
        title: 'Barind Centrography (SDE) & Rajshahi BFAST Change',
        category: 'M.Sc. Thesis & ML',
        crs: 'EPSG:32645',
        gradient: 'cyan',
        subtitle: 'Standard Deviational Ellipses & Time-Series Breakpoints',
        summary:
          'Spatial statistical centrography (weighted mean centers and 1-SD/2-SD ellipses) across Barind AEZ 25–27 alongside BFAST time-series structural breakpoint detection.',
        tools: ['PyQGIS / R', 'BFAST', 'Centrography SDE', 'Sentinel-2'],
        images: [
          {
            plate: 'Plate 123',
            caption: 'Barind 5-Class LULC & 1-SD / 2-SD Standard Deviational Ellipses',
            src: 'assets/portfolio/map_123_ju_rs.jpg',
          },
          {
            plate: 'Plate 127',
            caption: 'Rajshahi — BFAST Year-Wise Structural Breakpoints (2006–2015)',
            src: 'assets/portfolio/map_127_ju_rs.jpg',
          },
        ],
      },
      {
        id: 'hydrology-water-quality',
        title: 'Atrai–Punarbhaba Runoff & Hatirjheel Water Quality',
        category: 'Hydrology & Esri',
        crs: 'EPSG:32645 / 46',
        gradient: 'ocean',
        subtitle: 'DEM Catchment Modeling & In-Situ Urban Lake Geochemistry',
        summary:
          'Hydrological flow-accumulation and basin delineation across the Barind Tract paired with georeferenced Hatirjheel Lake multiparameter probe sampling (pH, TDS, EC, Temp).',
        tools: ['ArcGIS Spatial Analyst', 'SRTM 30m DEM', 'Field Probe Assay'],
        images: [
          {
            plate: 'Plate 129',
            caption: 'Atrai–Punarbhaba Basin — DEM Surface Runoff & Catchment Delineation',
            src: 'assets/portfolio/map_129_ju_hydro_esri.jpg',
          },
          {
            plate: 'Plate 136',
            caption: 'Hatirjheel Lake — In-Situ Water Quality Field Mapping (pH, TDS, EC)',
            src: 'assets/portfolio/map_136_ju_hydro_esri.jpg',
          },
        ],
      },
      {
        id: 'esri-climate-heat-solar',
        title: 'Esri Climate Action — Athens Heat Risk & Rooftop Solar',
        category: 'Hydrology & Esri',
        crs: 'ArcGIS Pro',
        gradient: 'blue',
        subtitle: 'Weighted Urban Heat Vulnerability & 2.5D DSM Solar Radiation',
        summary:
          'Esri Climate Action spatial models mapping postcode-level Athens Urban Heat Risk Index alongside building-footprint rooftop solar irradiance potential (kWh/m²) from DSMs.',
        tools: ['ArcGIS Pro 3.6', 'Arcade', 'Area Solar Radiation', 'Landsat 8'],
        images: [
          {
            plate: 'Plate 138',
            caption: 'Athens Urban Heat Risk Index — Postcode Vulnerability Overlay',
            src: 'assets/portfolio/map_138_ju_hydro_esri.jpg',
          },
          {
            plate: 'Plate 139',
            caption: 'Annual Rooftop Solar Resource Potential (ArcGIS Pro 2.5D DSM)',
            src: 'assets/portfolio/map_139_ju_hydro_esri.jpg',
          },
        ],
      },
    ],
  },
}
