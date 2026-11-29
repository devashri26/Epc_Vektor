// High-level overview of the 8 EPC Engineering Deliverables (Zero fake project tags)
export const DELIVERABLES_META = [
  {
    id: 'instrument-index',
    name: 'Instrument Index',
    shortDescription: 'Structured schedule of sensing, transmitting, indicating, and controlling instruments interpreted from P&IDs.',
    keyAttributes: [
      'Instrument identifiers & loop numbers',
      'Service descriptions & process locations',
      'Instrument types & ISA-5.1 classifications',
      'Signal types & associated control systems'
    ]
  },
  {
    id: 'line-list',
    name: 'Line List',
    shortDescription: 'Master process and utility piping schedule detailing line designations, specifications, and process routing.',
    keyAttributes: [
      'Line designations & nominal pipe sizes',
      'Fluid service codes & piping classes',
      'Insulation & heat tracing requirements',
      'Process origin and destination endpoints'
    ]
  },
  {
    id: 'equipment-list',
    name: 'Equipment List',
    shortDescription: 'Comprehensive directory of static and rotary mechanical equipment identified across the drawing package.',
    keyAttributes: [
      'Equipment identifiers & descriptions',
      'Design & operating callout parameters',
      'Nozzle counts and connection details',
      'Modular skid vs. field-erected boundaries'
    ]
  },
  {
    id: 'skid-information',
    name: 'Skid Information',
    shortDescription: 'Isolation and cataloging of packaged modular skids, vendor scopes, and battery limit tie-in interfaces.',
    keyAttributes: [
      'Skid designations & package boundaries',
      'Skid-mounted equipment & instrumentation',
      'Vendor scope demarcation details',
      'Process and utility tie-in points'
    ]
  },
  {
    id: 'piping-mto',
    name: 'Piping Material Take-Off (MTO)',
    shortDescription: 'Organized quantification of inline piping components, valves, and specialty fittings extracted from drawings.',
    keyAttributes: [
      'Manual, actuated, and check valves',
      'Control and safety relief valves',
      'Inline specialty items & strainers',
      'Grouping by size and piping class'
    ]
  },
  {
    id: 'io-list',
    name: 'DCS / PLC I/O List',
    shortDescription: 'System allocation schedule organizing analog and discrete signals across plant control and safety architectures.',
    keyAttributes: [
      'DCS, SIS, PLC, and FGS allocation',
      'AI, AO, DI, and DO signal classification',
      'Safety interlock & trip signal grouping',
      'Marshalling and fieldbus associations'
    ]
  },
  {
    id: 'control-loop-schedule',
    name: 'Control Loop Schedule',
    shortDescription: 'End-to-end control topology mapping linking primary sensors, transmitters, controllers, and final elements.',
    keyAttributes: [
      'Sensors & primary measuring elements',
      'Transmitters & indicating controllers',
      'Final control elements & actuators',
      'Cascade and safety interlock relationships'
    ]
  },
  {
    id: 'valve-schedule',
    name: 'Valve Schedule',
    shortDescription: 'Detailed valve register cataloging manual, control, shutdown, and pressure relief valves across all lines.',
    keyAttributes: [
      'Valve identifiers & body types',
      'Actuation & fail-safe classifications',
      'Associated piping line references',
      'Normal operating positions'
    ]
  }
];

export const WORKFLOW_STAGES = [
  {
    step: '01',
    name: 'Upload Drawings',
    description: 'Upload P&IDs, PFDs, legend sheets, and project piping specifications in vector PDF or scanned formats.'
  },
  {
    step: '02',
    name: 'AI Analysis',
    description: 'Extract symbols, text annotations, instrument bubbles, valves, and equipment boundaries accurately.'
  },
  {
    step: '03',
    name: 'Connect Topology',
    description: 'Link equipment, piping streams, control loops, and off-page connectors across multiple drawing sheets.'
  },
  {
    step: '04',
    name: 'Generate & Validate',
    description: 'Run automated consistency checks and export structured Excel and CSV EPC deliverables.'
  }
];
