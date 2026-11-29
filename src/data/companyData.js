export const COMPANY_INFO = {
  name: 'VektorEPC',
  legalName: 'VektorEPC Technologies',
  productName: 'VektorEPC Platform',
  tagline: 'AI-Powered EPC Engineering Intelligence & Automation',
  heroHeadline: 'From Engineering Drawings to Complete EPC Intelligence.',
  heroSubheadline: 'Transform complex P&ID drawings into structured engineering data, connected knowledge graphs, and ready-to-use EPC deliverables.',
  mission: 'We build affordable, easy-to-use AI tools that convert P&IDs into accurate engineering deliverables—making project execution faster, simpler, and foolproof for every engineer.',
  vision: 'Effortless, error-free engineering automation within everyone’s reach.',
  contactEmail: 'contact@vektorepc.com',
  contactPhone: '+1 (800) 555-0199',
  location: 'On-Premise & Enterprise Deployment',
  navLinks: [
    { name: 'Home', href: '/' },
    { name: 'Platform', href: '/product' },
    { name: 'Deliverables', href: '/solutions' },
    { name: 'Industries', href: '/industries' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ]
};

export const CORE_ADVANTAGES = [
  {
    title: 'Offline-Capable Processing',
    description: 'Designed to operate within local engineering networks without continuous internet connectivity, protecting sensitive plant drawings.',
    icon: 'ShieldCheck'
  },
  {
    title: 'Efficient Compute Footprint',
    description: 'Engineered with optimized CPU inference pipelines to reduce the need for dedicated GPU datacenter infrastructure.',
    icon: 'Cpu'
  },
  {
    title: 'Unified P&ID Extraction',
    description: 'Extracts interconnected information across instruments, equipment, valves, and piping in a single consolidated workflow.',
    icon: 'Layers'
  },
  {
    title: 'Multiple Deliverables in One Pass',
    description: 'Compiles Instrument Indexes, Line Lists, Equipment Lists, Skid Information, Piping MTOs, and Valve Schedules from connected drawing data.',
    icon: 'FileSpreadsheet'
  },
  {
    title: 'Streamlined QA & Validation',
    description: 'Accelerates repetitive engineering data extraction while providing structured discrepancy checks for engineer review.',
    icon: 'CheckCircle2'
  },
  {
    title: 'Multilingual to English Indexing',
    description: 'Processes supported multilingual engineering drawing inputs and generates standardized English engineering schedules.',
    icon: 'Languages'
  }
];

export const ENGINEERING_CHALLENGES = [
  {
    title: 'Manual Drawing Extraction',
    description: 'Engineers spend substantial hours manually transcribing tag numbers, line specifications, and equipment data from dense P&ID sheets into spreadsheets.'
  },
  {
    title: 'Disconnected Discipline Data',
    description: 'Piping, instrumentation, and process teams frequently maintain separate lists, leading to inconsistencies across project handovers.'
  },
  {
    title: 'Cross-Sheet Verification',
    description: 'Tracing process lines and off-page connectors across multi-sheet drawing packages manually is slow and prone to oversight.'
  },
  {
    title: 'Revision Management',
    description: 'Keeping downstream engineering schedules synchronized whenever drawing revisions occur creates ongoing administrative overhead.'
  },
  {
    title: 'Foreign Language P&IDs',
    description: 'Process P&IDs in German, Spanish, Portuguese and Italian, and generate structured English engineering deliverables in minutes.'
  }
];

export const KEY_CAPABILITIES = [
  {
    title: 'Intelligent P&ID Processing',
    description: 'Ingests native vector CAD PDFs and scanned engineering blueprints with automated title block and border recognition.',
    icon: 'ScanLine'
  },
  {
    title: 'Instrument & Equipment Recognition',
    description: 'Identifies ISA-5.1 instrument symbols, mechanical equipment contours, nozzles, and inline valve assemblies.',
    icon: 'Compass'
  },
  {
    title: 'Process Line & Connectivity Tracing',
    description: 'Extracts piping line designations and traces process streams across junctions and off-page continuation connectors.',
    icon: 'GitFork'
  },
  {
    title: 'Engineering Knowledge Graph',
    description: 'Connects equipment, piping, instruments, and valves into a unified relational topology.',
    icon: 'Network'
  },
  {
    title: 'Automated Validation Checks',
    description: 'Flags orphaned connectors, duplicate identifiers, and specification mismatches for streamlined engineering review.',
    icon: 'ShieldCheck'
  },
  {
    title: 'Structured Excel & CSV Export',
    description: 'Generates clean, standardized engineering schedules ready for import into enterprise plant engineering systems.',
    icon: 'FileSpreadsheet'
  }
];
