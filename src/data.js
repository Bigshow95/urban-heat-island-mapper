export const locations = [
  {
    location: 'Astana',
    type: 'City',
    vegetationCover: 18,
    avgAnnualTemperature: 3,
    surfaceTemperature: 34,
    buildingDensity: 65,
    heatRiskScore: 8,
    mapPosition: { left: '61%', top: '29%' },
    causes: ['Low vegetation cover', 'High building density', 'Large areas of concrete and asphalt'],
    recommendations: ['Expand urban green corridors', 'Use cool roof coatings', 'Introduce high-albedo pavement']
  },
  {
    location: 'Almaty',
    type: 'City',
    vegetationCover: 32,
    avgAnnualTemperature: 11,
    surfaceTemperature: 37,
    buildingDensity: 75,
    heatRiskScore: 7,
    mapPosition: { left: '78%', top: '79%' },
    causes: ['Dense urban development', 'Traffic and air pollution', 'Reduced airflow between buildings'],
    recommendations: ['Increase green roofs', 'Create shaded pedestrian zones', 'Improve air circulation through urban planning']
  },
  {
    location: 'Shymkent',
    type: 'City',
    vegetationCover: 22,
    avgAnnualTemperature: 14,
    surfaceTemperature: 40,
    buildingDensity: 60,
    heatRiskScore: 9,
    mapPosition: { left: '55%', top: '87%' },
    causes: ['High natural temperature', 'Low vegetation cover', 'Heat absorption by roads and buildings'],
    recommendations: ['Plant drought-resistant native trees', 'Use reflective roof materials', 'Add permeable pavements']
  },
  {
    location: 'Katon-Karagay National Park',
    type: 'Natural zone',
    vegetationCover: 75,
    avgAnnualTemperature: 1,
    surfaceTemperature: 18,
    buildingDensity: 2,
    heatRiskScore: 1,
    mapPosition: { left: '89%', top: '32%' },
    causes: ['Very low building density', 'High vegetation cover', 'Natural landscape'],
    recommendations: ['Preserve natural vegetation', 'Limit unnecessary construction', 'Use this area as a comparison model']
  },
  {
    location: 'Kolsai Lakes National Park',
    type: 'Natural zone',
    vegetationCover: 70,
    avgAnnualTemperature: 4,
    surfaceTemperature: 20,
    buildingDensity: 3,
    heatRiskScore: 2,
    mapPosition: { left: '78%', top: '82%' },
    causes: ['Low urbanization', 'High vegetation cover', 'Cooling effect of water bodies'],
    recommendations: ['Protect lake ecosystems', 'Prevent overdevelopment', 'Maintain natural cooling systems']
  },
  {
    location: 'Burabay National Park',
    type: 'Natural zone',
    vegetationCover: 65,
    avgAnnualTemperature: 3,
    surfaceTemperature: 21,
    buildingDensity: 5,
    heatRiskScore: 2,
    mapPosition: { left: '56%', top: '20%' },
    causes: ['Low building density', 'High tree cover', 'Presence of lakes and forests'],
    recommendations: ['Protect forest cover', 'Control tourism-related construction', 'Use sustainable planning rules']
  },
  {
    location: 'Aktobe',
    type: 'City',
    vegetationCover: 20,
    avgAnnualTemperature: 5,
    surfaceTemperature: 35,
    buildingDensity: 60,
    heatRiskScore: 7,
    mapPosition: { left: '28%', top: '35%' },
    causes: ['Low vegetation cover', 'Compact urban surfaces', 'Roads and rooftops storing heat'],
    recommendations: ['Expand roadside tree planting', 'Add cool roof coatings', 'Increase shaded public spaces']
  },
  {
    location: 'Atyrau',
    type: 'City',
    vegetationCover: 12,
    avgAnnualTemperature: 10,
    surfaceTemperature: 39,
    buildingDensity: 70,
    heatRiskScore: 9,
    mapPosition: { left: '13%', top: '49%' },
    causes: ['Very low vegetation cover', 'High building density', 'Hot dry surfaces near dense roads'],
    recommendations: ['Create river-linked green corridors', 'Use reflective pavement', 'Prioritize shade around schools and transit stops']
  },
  {
    location: 'Uralsk (Oral)',
    type: 'City',
    vegetationCover: 28,
    avgAnnualTemperature: 6,
    surfaceTemperature: 31,
    buildingDensity: 55,
    heatRiskScore: 6,
    mapPosition: { left: '14%', top: '22%' },
    causes: ['Moderate building density', 'Limited connected green space', 'Urban heat storage in paved areas'],
    recommendations: ['Connect parks with street trees', 'Protect river vegetation', 'Use lighter roofing materials']
  },
  {
    location: 'Aktau',
    type: 'City',
    vegetationCover: 10,
    avgAnnualTemperature: 12,
    surfaceTemperature: 38,
    buildingDensity: 65,
    heatRiskScore: 9,
    mapPosition: { left: '8%', top: '71%' },
    causes: ['Very low vegetation cover', 'High solar exposure', 'Dense built surfaces near the Caspian coast'],
    recommendations: ['Plant drought-resistant native greenery', 'Use cool roofs and shaded walkways', 'Add permeable cooling surfaces where possible']
  },
  {
    location: 'Ustyurt Plateau',
    type: 'Natural zone',
    vegetationCover: 35,
    avgAnnualTemperature: 8,
    surfaceTemperature: 24,
    buildingDensity: 1,
    heatRiskScore: 2,
    mapPosition: { left: '16%', top: '77%' },
    causes: ['Very low building density', 'Natural open landscape', 'Limited urban heat storage'],
    recommendations: ['Limit new construction', 'Protect natural land cover', 'Use as a low-urbanization comparison site']
  },
  {
    location: 'Caspian Steppe Reserve',
    type: 'Natural zone',
    vegetationCover: 60,
    avgAnnualTemperature: 7,
    surfaceTemperature: 21,
    buildingDensity: 2,
    heatRiskScore: 1,
    mapPosition: { left: '10%', top: '60%' },
    causes: ['High natural vegetation cover', 'Very low building density', 'Minimal heat-retaining infrastructure'],
    recommendations: ['Preserve steppe ecosystems', 'Avoid overdevelopment', 'Monitor vegetation health during droughts']
  },
  {
    location: 'Ural River Floodplain',
    type: 'Natural zone',
    vegetationCover: 70,
    avgAnnualTemperature: 6,
    surfaceTemperature: 20,
    buildingDensity: 3,
    heatRiskScore: 2,
    mapPosition: { left: '16%', top: '38%' },
    causes: ['High vegetation cover', 'Cooling effect of river floodplain ecosystems', 'Low building density'],
    recommendations: ['Protect floodplain vegetation', 'Restore riparian corridors', 'Keep construction away from sensitive river zones']
  }
]

export const subjectCards = [
  {
    title: 'Computer Science',
    range: 'Heat Risk Score 0-3',
    strategy: 'Heat Risk Simulation Dashboard',
    accent: 'from-indigo-500 to-violet-500',
    points: [
      'The website visualizes temperature and land-use data.',
      'The system calculates a Heat Risk Score.',
      'Interactive dashboards help planners test what-if scenarios.'
    ]
  },
  {
    title: 'Biology',
    range: 'Heat Risk Score 3-7',
    strategy: 'Urban Green Corridor Expansion',
    accent: 'from-emerald-500 to-teal-500',
    points: [
      'Excessive heat affects human health.',
      'Heat stress affects urban plants and animals.',
      'Green spaces cool cities through shade and transpiration.'
    ]
  },
  {
    title: 'Physics',
    range: 'Heat Risk Score 5-10',
    strategy: 'High-Albedo Pavement Materials',
    accent: 'from-amber-500 to-orange-500',
    points: [
      'Albedo explains how much sunlight a surface reflects.',
      'Asphalt and concrete absorb and radiate heat.',
      'Grass, water, and reflective surfaces reduce heat storage.'
    ]
  },
  {
    title: 'Chemistry',
    range: 'Heat Risk Score 6-10',
    strategy: 'Cool Roof Coatings',
    accent: 'from-sky-500 to-cyan-500',
    points: [
      'Higher temperatures increase formation of pollutants such as ground-level ozone.',
      'Heat can accelerate chemical reactions that affect air quality.',
      'Cool roof coatings can reduce heat absorption.'
    ]
  },
  {
    title: 'ESS',
    range: 'Heat Risk Score 7-10',
    strategy: 'Zoning-Based Heat Regulation Policy',
    accent: 'from-lime-500 to-emerald-500',
    points: [
      'Sustainable city planning can reduce heat risk.',
      'Environmental justice matters because some neighborhoods experience more heat.',
      'Green infrastructure helps cities adapt to climate change.'
    ]
  }
]

export const solutions = [
  {
    title: 'Biology Solution',
    name: 'Urban Green Corridor Expansion',
    points: [
      'Increase connected green spaces instead of isolated parks.',
      'Plant trees along roads and rivers.',
      'Use native drought-resistant species such as steppe grasses and poplar varieties.',
      'Plants cool the environment through transpiration and reduce heat stress.'
    ]
  },
  {
    title: 'Chemistry Solution',
    name: 'Cool Roof Coatings',
    points: [
      'Use white or titanium dioxide-based coatings.',
      'Increase albedo.',
      'Reduce infrared absorption by rooftops.',
      'Less absorbed solar energy lowers surface temperature.'
    ]
  },
  {
    title: 'Physics Solution',
    name: 'High-Albedo Pavement Materials',
    points: [
      'Replace dark asphalt with light-colored concrete or reflective asphalt.',
      'Use permeable pavements that allow water evaporation.',
      'Reduce heat storage and increase reflection.'
    ]
  },
  {
    title: 'ESS Solution',
    name: 'Zoning-Based Heat Regulation Policy',
    points: [
      'Require minimum green-space percentages in high-risk zones.',
      'Limit building density in heat hotspots.',
      'Incentivize green roofs in commercial districts.',
      'Address the heat problem at a system level.'
    ]
  },
  {
    title: 'Computer Science Solution',
    name: 'Heat Risk Simulation Dashboard',
    points: [
      'Let users change vegetation, building density, and surface temperature.',
      'Show how predicted heat risk changes.',
      'Help planners visualize consequences of urban design choices.'
    ]
  }
]

export const recommendationPlans = [
  {
    score: 1,
    level: 'Very low risk',
    focus: 'Protect existing cooling systems',
    actions: [
      'Keep natural vegetation and water systems undisturbed.',
      'Monitor surface temperature once per season.',
      'Use the area as a comparison model for hotter urban zones.'
    ]
  },
  {
    score: 2,
    level: 'Low risk',
    focus: 'Prevent future heat buildup',
    actions: [
      'Limit unnecessary construction in natural or semi-natural zones.',
      'Protect tree cover, wetlands, rivers, and lake edges.',
      'Use basic heat-risk simulation before approving new development.'
    ]
  },
  {
    score: 3,
    level: 'Low to moderate risk',
    focus: 'Use digital monitoring first',
    actions: [
      'Create a simple dashboard baseline for vegetation, buildings, and surface temperature.',
      'Identify small paved hotspots around roads, parking areas, and schools.',
      'Add shade only where the dashboard shows repeated warming.'
    ]
  },
  {
    score: 4,
    level: 'Moderate risk',
    focus: 'Start targeted greening',
    actions: [
      'Plant native drought-resistant trees along the warmest streets.',
      'Connect isolated parks with small green corridors.',
      'Add shaded pedestrian areas near schools, bus stops, and public squares.'
    ]
  },
  {
    score: 5,
    level: 'Moderate risk',
    focus: 'Combine greening with reflective surfaces',
    actions: [
      'Expand urban green corridors along roads and rivers.',
      'Replace selected dark asphalt areas with high-albedo pavement.',
      'Use permeable surfaces where evaporation can help cooling.'
    ]
  },
  {
    score: 6,
    level: 'Elevated risk',
    focus: 'Retrofit heat-absorbing materials',
    actions: [
      'Apply cool roof coatings on schools, malls, and public buildings.',
      'Use reflective pavement in parking lots and wide sidewalks.',
      'Increase street trees in dense blocks with low vegetation cover.'
    ]
  },
  {
    score: 7,
    level: 'High risk',
    focus: 'Layer several mitigation systems',
    actions: [
      'Combine green corridors, cool roofs, and high-albedo pavement in the same district.',
      'Create shaded pedestrian routes between homes, schools, parks, and transport stops.',
      'Use the dashboard to compare before-and-after risk scenarios.'
    ]
  },
  {
    score: 8,
    level: 'Very high risk',
    focus: 'Add planning rules and district retrofits',
    actions: [
      'Require minimum green-space percentages in high-risk zones.',
      'Limit building density where airflow is already reduced.',
      'Incentivize green roofs and reflective materials in commercial districts.'
    ]
  },
  {
    score: 9,
    level: 'Severe risk',
    focus: 'Launch an urban heat action plan',
    actions: [
      'Prioritize vulnerable neighborhoods for tree planting, shade, and cooling centers.',
      'Retrofit roofs, roads, and public spaces at district scale.',
      'Use zoning policy to stop new construction from increasing the heat burden.'
    ]
  },
  {
    score: 10,
    level: 'Extreme risk',
    focus: 'Redesign the urban system',
    actions: [
      'Combine city-wide green infrastructure, strict heat zoning, and reflective construction standards.',
      'Redesign transport corridors and building layouts to improve airflow.',
      'Use continuous simulation to test every major urban planning decision.'
    ]
  }
]
