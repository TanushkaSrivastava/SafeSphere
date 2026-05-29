// Mock Database for Crime RAG Map Platform

export const INCIDENT_TYPES = [
  'Theft',
  'Assault',
  'Harassment',
  'Vandalism',
  'Burglary',
  'Drug-related'
];

export const RISK_LEVELS = {
  HIGH: 'High',
  MEDIUM: 'Medium',
  SAFE: 'Safe'
};

// District configuration with coordinates (centered around Noida/Delhi NCR)
export const DISTRICTS = {
  'Noida Sector 62': { lat: 28.6219, lng: 77.3793, safetyScore: 82, risk: RISK_LEVELS.SAFE },
  'Noida Sector 18': { lat: 28.5708, lng: 77.3261, safetyScore: 55, risk: RISK_LEVELS.MEDIUM },
  'Indirapuram': { lat: 28.6360, lng: 77.3688, safetyScore: 78, risk: RISK_LEVELS.SAFE },
  'Mayur Vihar': { lat: 28.6041, lng: 77.3025, safetyScore: 35, risk: RISK_LEVELS.HIGH },
  'Connaught Place': { lat: 28.6304, lng: 77.2177, safetyScore: 68, risk: RISK_LEVELS.MEDIUM },
  'Dwarka': { lat: 28.5823, lng: 77.0500, safetyScore: 75, risk: RISK_LEVELS.SAFE },
  'Cyber City': { lat: 28.4952, lng: 77.0894, safetyScore: 88, risk: RISK_LEVELS.SAFE },
  'Saket': { lat: 28.5244, lng: 77.2066, safetyScore: 48, risk: RISK_LEVELS.MEDIUM },
  'Old Delhi': { lat: 28.6562, lng: 77.2307, safetyScore: 28, risk: RISK_LEVELS.HIGH }
};

// Heatmap intensity grid points
export const HEATMAP_POINTS = [
  { lat: 28.6041, lng: 77.3025, weight: 0.9 }, // Mayur Vihar (High)
  { lat: 28.6050, lng: 77.3010, weight: 0.8 },
  { lat: 28.6030, lng: 77.3040, weight: 0.75 },
  { lat: 28.6562, lng: 77.2307, weight: 0.95 }, // Old Delhi (High)
  { lat: 28.6570, lng: 77.2320, weight: 0.85 },
  { lat: 28.6550, lng: 77.2290, weight: 0.8 },
  { lat: 28.5708, lng: 77.3261, weight: 0.6 },  // Sector 18 (Medium)
  { lat: 28.5720, lng: 77.3280, weight: 0.5 },
  { lat: 28.5244, lng: 77.2066, weight: 0.65 }, // Saket (Medium)
  { lat: 28.5250, lng: 77.2080, weight: 0.55 },
  { lat: 28.6304, lng: 77.2177, weight: 0.4 },  // Connaught Place (Low-Medium)
  { lat: 28.6219, lng: 77.3793, weight: 0.2 },  // Sector 62 (Safe)
  { lat: 28.4952, lng: 77.0894, weight: 0.15 }  // Cyber City (Safe)
];

// Individual incident markers
export const INCIDENTS = [
  {
    id: 1,
    title: 'Bag Snatching at Metro Exit',
    type: 'Theft',
    risk: RISK_LEVELS.HIGH,
    district: 'Mayur Vihar',
    lat: 28.6041,
    lng: 77.3025,
    date: '2026-05-28',
    time: '21:30',
    description: 'Two suspects on a motorbike snatched a laptop bag from a pedestrian outside the metro station. Active investigation in progress.'
  },
  {
    id: 2,
    title: 'Shoplifting Incident',
    type: 'Theft',
    risk: RISK_LEVELS.MEDIUM,
    district: 'Noida Sector 18',
    lat: 28.5708,
    lng: 77.3261,
    date: '2026-05-28',
    time: '16:15',
    description: 'A shoplifter was detained by mall security after attempting to flee with unpaid clothing. Handed over to Sector 18 Police Post.'
  },
  {
    id: 3,
    title: 'Late Night Verbal Altercation',
    type: 'Assault',
    risk: RISK_LEVELS.MEDIUM,
    district: 'Connaught Place',
    lat: 28.6304,
    lng: 77.2177,
    date: '2026-05-27',
    time: '23:45',
    description: 'Arguing between two groups outside a restaurant escalated. Police dispersed the crowd, minor injuries reported.'
  },
  {
    id: 4,
    title: 'Vandalism of Public Benches',
    type: 'Vandalism',
    risk: RISK_LEVELS.SAFE,
    district: 'Noida Sector 62',
    lat: 28.6219,
    lng: 77.3793,
    date: '2026-05-27',
    time: '02:00',
    description: 'Spray painting on park infrastructure. Clean-up scheduled by resident welfare association.'
  },
  {
    id: 5,
    title: 'Pickpocketing in Crowded Bazaar',
    type: 'Theft',
    risk: RISK_LEVELS.HIGH,
    district: 'Old Delhi',
    lat: 28.6562,
    lng: 77.2307,
    date: '2026-05-28',
    time: '13:10',
    description: 'Tourist reported theft of wallet from back pocket while walking in Chandni Chowk bazaar area.'
  },
  {
    id: 6,
    title: 'Aggressive Harassment Near Bus Stop',
    type: 'Harassment',
    risk: RISK_LEVELS.HIGH,
    district: 'Saket',
    lat: 28.5244,
    lng: 77.2066,
    date: '2026-05-26',
    time: '20:10',
    description: 'A group of youths harassed commuters waiting at the bus stop. Local security guard intervened. Police patrol increased.'
  },
  {
    id: 7,
    title: 'Car Accessory Theft',
    type: 'Theft',
    risk: RISK_LEVELS.MEDIUM,
    district: 'Saket',
    lat: 28.5260,
    lng: 77.2090,
    date: '2026-05-25',
    time: '03:40',
    description: 'Side mirrors stolen from a vehicle parked overnight in a residential street.'
  },
  {
    id: 8,
    title: 'House Burglary Attempt',
    type: 'Burglary',
    risk: RISK_LEVELS.MEDIUM,
    district: 'Indirapuram',
    lat: 28.6360,
    lng: 77.3688,
    date: '2026-05-25',
    time: '11:00',
    description: 'Locks were found tampered with on a locked apartment unit. Suspects fled when neighbor approached.'
  },
  {
    id: 9,
    title: 'Street Drug Sale',
    type: 'Drug-related',
    risk: RISK_LEVELS.HIGH,
    district: 'Old Delhi',
    lat: 28.6540,
    lng: 77.2280,
    date: '2026-05-28',
    time: '22:00',
    description: 'Suspicious transaction observed by plainclothes police. One suspect arrested with contraband.'
  },
  {
    id: 10,
    title: 'Unauthorized Entry into Office Complex',
    type: 'Vandalism',
    risk: RISK_LEVELS.SAFE,
    district: 'Cyber City',
    lat: 28.4952,
    lng: 77.0894,
    date: '2026-05-24',
    time: '18:40',
    description: 'Intruder trespassed into parking deck, triggering alarms. Detained by building security immediately.'
  },
  {
    id: 11,
    title: 'Attempted Snatching near Park',
    type: 'Theft',
    risk: RISK_LEVELS.MEDIUM,
    district: 'Noida Sector 18',
    lat: 28.5680,
    lng: 77.3240,
    date: '2026-05-28',
    time: '19:45',
    description: 'A pedestrian managed to hold onto their phone when a cyclist tried to swipe it while passing.'
  },
  {
    id: 12,
    title: 'Late Night Safe Zone Patrol Note',
    type: 'Vandalism',
    risk: RISK_LEVELS.SAFE,
    district: 'Dwarka',
    lat: 28.5823,
    lng: 77.0500,
    date: '2026-05-27',
    time: '23:00',
    description: 'Dwarka sector patrols reports no safety hazards. All street lighting functioning.'
  }
];

// Area boundaries for risk polygons (Red, Amber, Green)
export const RISK_POLYGONS = [
  {
    id: 'poly-1',
    name: 'Mayur Vihar High-Risk Area',
    color: '#EF4444',
    opacity: 0.15,
    risk: RISK_LEVELS.HIGH,
    points: [
      { lat: 28.6120, lng: 77.2950 },
      { lat: 28.6140, lng: 77.3150 },
      { lat: 28.5960, lng: 77.3120 },
      { lat: 28.5940, lng: 77.2920 }
    ]
  },
  {
    id: 'poly-2',
    name: 'Old Delhi Red Zone',
    color: '#EF4444',
    opacity: 0.15,
    risk: RISK_LEVELS.HIGH,
    points: [
      { lat: 28.6620, lng: 77.2220 },
      { lat: 28.6650, lng: 77.2420 },
      { lat: 28.6500, lng: 77.2400 },
      { lat: 28.6480, lng: 77.2200 }
    ]
  },
  {
    id: 'poly-3',
    name: 'Sector 18 Commercial Hub',
    color: '#FACC15',
    opacity: 0.15,
    risk: RISK_LEVELS.MEDIUM,
    points: [
      { lat: 28.5780, lng: 77.3200 },
      { lat: 28.5760, lng: 77.3360 },
      { lat: 28.5630, lng: 77.3320 },
      { lat: 28.5650, lng: 77.3160 }
    ]
  },
  {
    id: 'poly-4',
    name: 'Saket District Center Outer Ring',
    color: '#FACC15',
    opacity: 0.15,
    risk: RISK_LEVELS.MEDIUM,
    points: [
      { lat: 28.5300, lng: 77.2000 },
      { lat: 28.5320, lng: 77.2140 },
      { lat: 28.5180, lng: 77.2120 },
      { lat: 28.5160, lng: 77.1980 }
    ]
  },
  {
    id: 'poly-5',
    name: 'Sector 62 Institutional Zone',
    color: '#22C55E',
    opacity: 0.12,
    risk: RISK_LEVELS.SAFE,
    points: [
      { lat: 28.6300, lng: 77.3700 },
      { lat: 28.6320, lng: 77.3900 },
      { lat: 28.6140, lng: 77.3880 },
      { lat: 28.6120, lng: 77.3680 }
    ]
  },
  {
    id: 'poly-6',
    name: 'Cyber City Elite Park',
    color: '#22C55E',
    opacity: 0.12,
    risk: RISK_LEVELS.SAFE,
    points: [
      { lat: 28.5020, lng: 77.0820 },
      { lat: 28.5040, lng: 77.0980 },
      { lat: 28.4880, lng: 77.0960 },
      { lat: 28.4860, lng: 77.0800 }
    ]
  }
];

// Recent real-time security alerts
export const RECENT_ALERTS = [
  {
    id: 1,
    title: 'High Theft Alert - Mayur Vihar',
    message: 'Increased motorcycle snatching reports near Metro stations in Mayur Vihar between 8 PM - 11 PM. Avoid poorly-lit alleyways.',
    type: 'Warning',
    time: '2 hours ago',
    level: 'High'
  },
  {
    id: 2,
    title: 'Special Patrol Force Deploying',
    message: 'Local Police have dispatched additional mobile surveillance vans to Noida Sector 18 and Sector 62 transit hubs to secure late commuters.',
    type: 'Info',
    time: '5 hours ago',
    level: 'Safe'
  },
  {
    id: 3,
    title: 'Harassment Spike in Saket Area',
    message: 'Increased complaints from female commuters near Saket commercial complexes in the evenings. PCR vans stationed near multiplex gates.',
    type: 'Caution',
    time: '1 day ago',
    level: 'Medium'
  },
  {
    id: 4,
    title: 'Inclement Weather & Poor Visibility',
    message: 'Heavy smog in Connaught Place outer circle limits street-light efficiency. Drive with caution; pedestrian visibility reduced.',
    type: 'Info',
    time: '1 day ago',
    level: 'Medium'
  }
];

// Safe Routes Mock Data
export const ROUTE_MOCKS = {
  // Sector 62 to Connaught Place
  'Noida Sector 62 -> Connaught Place': [
    {
      id: 'route-safe',
      name: 'Safe Navigation Route (Recommended)',
      distance: '18.5 km',
      duration: '32 mins',
      riskScore: 12,
      safetyScore: 92,
      color: '#22C55E',
      points: [
        { lat: 28.6219, lng: 77.3793 }, // Sector 62
        { lat: 28.6280, lng: 77.3620 },
        { lat: 28.6180, lng: 77.3400 },
        { lat: 28.6010, lng: 77.3200 }, // Bypassing Mayur Vihar Red Zone (going south-east)
        { lat: 28.5880, lng: 77.2900 },
        { lat: 28.5980, lng: 77.2600 },
        { lat: 28.6150, lng: 77.2350 },
        { lat: 28.6304, lng: 77.2177 }  // Connaught Place
      ],
      description: 'Fully well-lit highway route avoiding the Mayur Vihar high-theft corridor. Includes 4 operational CCTV intersections and active police kiosks.',
      stats: { lighting: 'Excellent (98%)', patrols: 'High (3 PCR nodes)', cameraCoverage: '90%' }
    },
    {
      id: 'route-fast',
      name: 'Direct Route (High-Risk Incident Zones)',
      distance: '15.8 km',
      duration: '25 mins',
      riskScore: 78,
      safetyScore: 28,
      color: '#EF4444',
      points: [
        { lat: 28.6219, lng: 77.3793 }, // Sector 62
        { lat: 28.6160, lng: 77.3450 },
        { lat: 28.6041, lng: 77.3025 }, // Mayur Vihar Red Zone center
        { lat: 28.6090, lng: 77.2650 },
        { lat: 28.6304, lng: 77.2177 }  // Connaught Place
      ],
      description: 'Shorter route but cuts directly through the Mayur Vihar metro underpass, which has registered 6 phone snatching incidents this week.',
      stats: { lighting: 'Poor (30%)', patrols: 'None', cameraCoverage: '15%' }
    },
    {
      id: 'route-alt',
      name: 'Alternative Bypass Route',
      distance: '20.1 km',
      duration: '38 mins',
      riskScore: 42,
      safetyScore: 65,
      color: '#FACC15',
      points: [
        { lat: 28.6219, lng: 77.3793 }, // Sector 62
        { lat: 28.6380, lng: 77.3400 },
        { lat: 28.6480, lng: 77.2900 },
        { lat: 28.6500, lng: 77.2500 },
        { lat: 28.6304, lng: 77.2177 }  // Connaught Place
      ],
      description: 'Alternative northern route. Avoids Mayur Vihar but experiences moderate delays and medium risk near Anand Vihar border transit yards.',
      stats: { lighting: 'Average (70%)', patrols: 'Occasional', cameraCoverage: '50%' }
    }
  ],
  // Noida Sector 18 to Saket
  'Noida Sector 18 -> Saket': [
    {
      id: 'route-safe',
      name: 'DND Safe Highway Path',
      distance: '16.2 km',
      duration: '28 mins',
      riskScore: 18,
      safetyScore: 88,
      color: '#22C55E',
      points: [
        { lat: 28.5708, lng: 77.3261 }, // Sector 18
        { lat: 28.5720, lng: 77.2900 }, // DND Toll
        { lat: 28.5580, lng: 77.2500 },
        { lat: 28.5420, lng: 77.2300 }, // Ring road
        { lat: 28.5244, lng: 77.2066 }  // Saket
      ],
      description: 'Main highway route. High volume traffic, completely monitored by tolls and speed cameras, continuous patrol coverage.',
      stats: { lighting: 'Excellent (100%)', patrols: 'Constant', cameraCoverage: '95%' }
    },
    {
      id: 'route-fast',
      name: 'Okhla Industrial Cut (Medium-High Risk)',
      distance: '13.0 km',
      duration: '22 mins',
      riskScore: 68,
      safetyScore: 42,
      color: '#EF4444',
      points: [
        { lat: 28.5708, lng: 77.3261 }, // Sector 18
        { lat: 28.5520, lng: 77.2980 },
        { lat: 28.5400, lng: 77.2700 }, // Okhla inner dark zones
        { lat: 28.5300, lng: 77.2350 },
        { lat: 28.5244, lng: 77.2066 }  // Saket
      ],
      description: 'Cuts through Okhla phase-III inner commercial sector. Unlit lanes, low traffic density at night, high commercial theft zone.',
      stats: { lighting: 'Poor (18%)', patrols: 'Rare', cameraCoverage: '10%' }
    }
  ]
};

// AI assistant sample dialogue options & response datasets
export const AI_KNOWLEDGE_BASE = [
  {
    query: 'Which area is safest nearby?',
    reply: `Based on current geospatial police records, the safest surrounding sectors are **Noida Sector 62** (Safety Index: **82/100**) and **Gurugram Cyber City** (Safety Index: **88/100**). Both areas exhibit:
* Low incident density per 10,000 residents.
* 24/7 private security presence + high-frequency CCTV grids.
* Very minor vandalism or theft notifications, with response times under 4 minutes.
Here is the risk comparison for your local quadrants:`,
    hasChart: true,
    chartType: 'bar',
    chartData: [
      { name: 'Cyber City', Safety: 88, Risk: 12 },
      { name: 'Noida Sec 62', Safety: 82, Risk: 18 },
      { name: 'Indirapuram', Safety: 78, Risk: 22 },
      { name: 'Connaught Pl', Safety: 68, Risk: 32 },
      { name: 'Saket', Safety: 48, Risk: 52 },
      { name: 'Mayur Vihar', Safety: 35, Risk: 65 }
    ]
  },
  {
    query: 'Show crime trends in Noida.',
    reply: `Analyzing crime trends in **Noida** over the past 30 days. We detect an overall **decrease of 14%** in physical assault reports due to targeted night patrols in Sector 18, but a **9% uptick** in vehicle part thefts in Sector 62 during early morning hours (2 AM - 5 AM).

**Key Findings:**
1. **Critical times**: 8:00 PM to 12:00 AM accounts for 62% of incidents.
2. **Prevalent type**: Theft / Snatching represents the majority of notifications.
3. **Hotspot areas**: Noida Sector 18 transit hub gates.

Below is the weekly crime distribution index for Noida:`,
    hasChart: true,
    chartType: 'line',
    chartData: [
      { name: 'Week 1', incidents: 42, resolved: 31 },
      { name: 'Week 2', incidents: 38, resolved: 33 },
      { name: 'Week 3', incidents: 45, resolved: 36 },
      { name: 'Week 4', incidents: 31, resolved: 29 }
    ]
  },
  {
    query: 'Which locations have the highest theft incidents?',
    reply: `Geospatial analytics shows that the areas with the highest theft concentration are:
1. **Mayur Vihar Metro Corridor** - 24 theft incidents registered in the past 14 days (mostly bag & phone snatching).
2. **Old Delhi / Chandni Chowk Bazaar** - 38 pickpocketing incidents reported (largely due to high pedestrian density).
3. **Saket Commercial Area** - 15 vehicular/personal accessory thefts.

We recommend enabling the **Heatmap Overlay** on the main map view to visually locate these clusters. Here is the absolute volume comparison:`,
    hasChart: true,
    chartType: 'pie',
    chartData: [
      { name: 'Old Delhi (Pickpocket)', value: 38, fill: '#EF4444' },
      { name: 'Mayur Vihar (Snatching)', value: 24, fill: '#EF4444' },
      { name: 'Saket (Vehicle/Personal)', value: 15, fill: '#FACC15' },
      { name: 'Noida Sector 18 (Shoplifting)', value: 12, fill: '#FACC15' },
      { name: 'Other Regions', value: 8, fill: '#22C55E' }
    ]
  },
  {
    query: 'What is the safest route between two locations?',
    reply: `To find the safest route:
1. Navigate to the **Safe Route Finder** page using the sidebar.
2. Input your start and end locations (e.g., **Noida Sector 62** to **Connaught Place**).
3. The RAG routing engine will automatically calculate:
   * **Safe Route (Green)**: Bypasses Mayur Vihar high-risk polygons by redirecting through high-patrol bypasses.
   * **Direct Route (Red)**: Goes straight through high-incident corridors.

The engine analyzes real-time incident reports, streetlighting levels, and patrol density to give you a percentage-based safety rating. Safe routes have a minimum threshold of **85/100** safety index.`,
    hasChart: false
  }
];
