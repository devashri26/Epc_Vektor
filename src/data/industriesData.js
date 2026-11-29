// Realistic industrial application data for all 8 target industrial sectors
export const INDUSTRIES_DATA = [
  {
    id: 'oil-and-gas',
    name: 'Oil & Gas',
    tagline: 'Upstream Offshore Platforms, FPSOs & Gathering Stations',
    description: 'Upstream exploration and offshore production facilities involve high-density P&IDs with extensive safety instrumented systems (SIS), emergency shutdown (ESD) valves, wellhead manifolds, and multi-vendor packaged skids.',
    challenges: [
      'Massive multi-discipline drawing packages across hundreds of sheets',
      'Stringent safety instrumented system (SIS/ESD) verification requirements',
      'Frequent brownfield revisions creating discrepancies between as-built drawings and registries',
      'Harsh offshore operating environments requiring strict metallurgy tracking'
    ],
    capabilities: [
      'Rapid extraction of SIL-rated instruments and safety interlock schedules',
      'Automated segregation of vendor package skid boundaries from ISBL facilities',
      'Concurrent generation of high-pressure piping MTOs and wellhead line lists',
      'Cross-sheet tracing of flare headers and emergency depressurizing loops'
    ],
    keyDeliverables: ['DCS/PLC I/O List (ESD/SIS Focus)', 'Piping MTO (High Pressure Alloys)', 'Skid Information', 'Valve Schedule'],
    image: 'https://images.unsplash.com/photo-1544256718-3bcf237f3974?auto=format&fit=crop&w=1200&q=80',
    category: 'Upstream & Offshore'
  },
  {
    id: 'refineries',
    name: 'Refineries',
    tagline: 'Crude Distillation, Hydrocracking, Catalytic Reforming & Coking Units',
    description: 'Petroleum refineries operate continuous high-temperature, high-pressure conversion units where precise line lists, high-temperature insulation schedules, and control valve specifications are mission-critical.',
    challenges: [
      'Decades of accumulated legacy scanned blueprints with varying drafting styles',
      'Dense control loops, cascade controllers, and complex fractionator pumparounds',
      'Strict environmental compliance requiring continuous emission analyzer schedules',
      'Turnaround maintenance demanding rapid and reliable piping material take-offs'
    ],
    capabilities: [
      'Neural OCR for legacy scanned paper drawings dating back to pre-CAD eras',
      'Accurate parsing of fractionator reflux loops, trim coolers, and reboilers',
      'Automated Line List compilation with high-temperature insulation specifications',
      'Cross-unit off-page connector tracing connecting CDU, Hydrotreater, and FCC units'
    ],
    keyDeliverables: ['Line List with Insulation Classes', 'Control Loop Schedule', 'Instrument Index (ISA-5.1)', 'Valve Schedule'],
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    category: 'Downstream Processing'
  },
  {
    id: 'petrochemical-plants',
    name: 'Petrochemical Plants',
    tagline: 'Ethylene Crackers, Aromatics, Polymerization & Olefins Complexes',
    description: 'Petrochemical complexes feature high-temperature chemical reaction circuits, polymerization loops, catalyst handling, and intricate steam cracking networks requiring rigorous piping and instrument schedules.',
    challenges: [
      'Aggressive and corrosive chemical services requiring exact metallurgy identification',
      'Extensive split-range valve configurations for exothermic reactor temperature control',
      'Multitude of proprietary vendor reaction skids with isolated battery limits',
      'Frequent project debottlenecking revamps requiring rapid schedule generation'
    ],
    capabilities: [
      'Piping spec verification ensuring metallurgy matches corrosive service codes',
      'Automated extraction of reactor safety relief valves (PSVs) and rupture discs',
      'Generation of unified equipment lists linking reactors, agitators, and condensers',
      'Complete I/O lists segregating DCS regulatory control from reactor SIS interlocks'
    ],
    keyDeliverables: ['Equipment List (Reactors & Vessels)', 'Piping MTO (Alloy Metallurgy)', 'Instrument Index', 'Control Loop Schedule'],
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    category: 'Petrochemicals'
  },
  {
    id: 'chemical-industries',
    name: 'Chemical Industries',
    tagline: 'Specialty Chemicals, Batch Synthesis, Fertilizer & Acid Facilities',
    description: 'Batch and continuous specialty chemical manufacturing relies on accurate recipe dosing skids, automated manifold valving, jacketed reaction vessels, and hazardous vapor treatment systems.',
    challenges: [
      'Frequent recipe alterations and multi-product piping reconfigurations',
      'Extensive use of PTFE-lined, hastelloy, and titanium valves and piping components',
      'Complex multi-product manifold routing requiring precise valve sequence verification',
      'Toxic gas detection and environmental scrubber system documentation'
    ],
    capabilities: [
      'Detailed valve schedule generation tracking lining and body material callouts',
      'Skid information extraction for modular chemical dosing and blending units',
      'Verification of process line endpoints between storage tanks and reaction vessels',
      'Automated I/O scheduling for toxic vapor sensors and scrubber interlocks'
    ],
    keyDeliverables: ['Valve Schedule (Lined & Specialty)', 'Skid Information', 'Line List', 'DCS/PLC I/O List'],
    image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1200&q=80',
    category: 'Chemical Processing'
  },
  {
    id: 'power-plants',
    name: 'Power Plants',
    tagline: 'Combined Cycle Gas Turbines, Supercritical Thermal & Balance of Plant',
    description: 'Thermal and gas-fired power generation facilities feature ultra-high-pressure steam circuits, condensate return loops, turbine bypass stations, and boiler feedwater treatment systems with thousands of critical valves.',
    challenges: [
      'Supercritical steam line specifications with severe creep and thermal stress parameters',
      'High-speed turbine trip interlocks and bypass control loop architectures',
      'Multi-vendor packages (Turbine generator, HRSG boiler, Water treatment plant)',
      'Rigorous quality assurance standards for balance-of-plant engineering handovers'
    ],
    capabilities: [
      'Extraction of high-pressure boiler piping MTOs including heavy-wall alloy valves',
      'Mapping of turbine protection system I/O directly into DCS and ESD schedules',
      'Reconstruction of closed condensate loops across dozens of P&ID sheets',
      'Automated equipment lists cross-referencing feedwater pumps, deaerators, and heaters'
    ],
    keyDeliverables: ['Line List (High Temp/Pressure Steam)', 'DCS/PLC I/O List', 'Equipment List', 'Control Loop Schedule'],
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80',
    category: 'Energy Infrastructure'
  },
  {
    id: 'water-treatment',
    name: 'Water Treatment',
    tagline: 'Seawater RO Desalination, Municipal Water & Industrial Effluent Facilities',
    description: 'Modern reverse osmosis (RO) desalination and wastewater treatment facilities utilize extensive membrane skids, chemical coagulation dosing, and energy recovery devices.',
    challenges: [
      'High replication of modular membrane racks (Skid 1 through Skid 30)',
      'Corrosive seawater service requiring duplex/super duplex stainless steel piping',
      'Extensive pump flow and pressure control loops with variable frequency drives (VFD)',
      'Tight project delivery schedules typical of municipal EPC tenders'
    ],
    capabilities: [
      'Automated extraction of high-pressure RO feed line lists and membrane skid schedules',
      'Replication intelligence that extracts repetitive modular rack configurations reliably',
      'Detailed valve schedule highlighting energy recovery valve sequences and backwash valves',
      'Complete instrument index covering conductivity, turbidity, pH, and ORP transmitters'
    ],
    keyDeliverables: ['Skid Information (RO Trains)', 'Valve Schedule', 'Instrument Index (Water Quality Analyzers)', 'Line List'],
    image: 'https://images.unsplash.com/photo-1584467735815-f778f274e296?auto=format&fit=crop&w=1200&q=80',
    category: 'Water & Utilities'
  },
  {
    id: 'pharmaceutical-industries',
    name: 'Pharmaceutical Industries',
    tagline: 'Active Pharmaceutical Ingredients (API) & Biologics Clean Facilities',
    description: 'Biologics and pharmaceutical facilities require sanitary diaphragm valves, Clean-in-Place (CIP), Steam-in-Place (SIP), and zero-dead-leg piping verification under strict cGMP regulations.',
    challenges: [
      'Strict hygienic piping requirements (surface finish, slope, zero dead leg)',
      'Complex CIP/SIP distribution circuits interlaced with production batch reactors',
      'Rigorous validation requirements where discrepancy between P&ID and schedules delays qualification',
      'Extensive use of sanitary diaphragm valves, mass flowmeters, and sterile filters'
    ],
    capabilities: [
      'Automated verification of sanitary valve tags and zero-dead-leg design callouts',
      'Generation of dedicated CIP/SIP line lists with slope and drainability notes',
      'Instrument index extraction focusing on calibrated hygienic sensors and conductivity meters',
      'Comprehensive clean utility equipment lists (WFI stills, clean steam generators)'
    ],
    keyDeliverables: ['Sanitary Valve Schedule', 'Line List (WFI, CIP, Process)', 'Instrument Index (cGMP Calibration)', 'Equipment List'],
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1200&q=80',
    category: 'Life Sciences'
  },
  {
    id: 'epc-engineering-consultants',
    name: 'EPC Engineering Consultants',
    tagline: 'Front-End Engineering Design (FEED) & Detailed Engineering Contractors',
    description: 'Global EPC consultants and engineering contractors handle multi-project drawing packages under tight bid schedules, requiring rapid material take-offs and consistent multi-discipline coordination.',
    challenges: [
      'Managing heterogeneous client drawing conventions and proprietary symbologies',
      'Fast-track FEED study deadlines where manual take-offs consume disproportionate budget',
      'Need to populate SmartPlant Instrumentation (SPI) and AVEVA databases without errors',
      'Balancing engineering drafting workload during peak proposal and detailed design phases'
    ],
    capabilities: [
      'Configurable project rule engine adapting to varied client PMS and legend standards',
      'Rapid turnaround of preliminary MTOs and equipment counts for proposal estimation',
      'Standardized CSV/Excel exports formatted for direct import into SPI and plant databases',
      'Discrepancy validation engine flagging drawing errors before client design reviews'
    ],
    keyDeliverables: ['Instrument Index (SPI Format)', 'Piping MTO', 'Equipment List', 'Line List'],
    image: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
    category: 'EPC Contracting'
  }
];
