// High-level overview of VektorEPC Platform modules (Zero fake project tags)
export const PRODUCT_SECTIONS = [
  {
    id: 'drawing-processing',
    title: 'P&ID and PFD Drawing Processing',
    summary: 'Multi-scale vector and raster ingestion tailored for dense industrial engineering diagrams.',
    description: 'The platform ingests native vector PDFs from major CAD tools alongside high-resolution scanned blueprints. It isolates drawing borders, parses title block metadata, and prepares the drawing plane for entity recognition.',
    keyPoints: [
      'Direct vector path parsing with sub-pixel geometric precision',
      'Adaptive optical character recognition (OCR) for scanned legacy blueprints',
      'Automated title block metadata extraction',
      'Spatial coordinate indexing across multi-sheet packages'
    ]
  },
  {
    id: 'instrument-equipment-recog',
    title: 'Instrument and Equipment Recognition',
    summary: 'Automated identification of mechanical equipment, valves, and instrumentation symbols.',
    description: 'Identifies static and rotary equipment boundaries alongside discrete field-mounted and control room instrument symbols, disambiguating mechanical items from inline piping fittings.',
    keyPoints: [
      'Equipment contour detection and nozzle enumeration',
      'Recognition of standard concentric and dashed instrument bubbles',
      'Valve body and actuator classification',
      'Packaged vendor skid boundary isolation'
    ]
  },
  {
    id: 'isa-tag-interpretation',
    title: 'ISA-5.1 Tag Interpretation',
    summary: 'Structured interpretation of standard and project-configured instrument tag syntax.',
    description: 'Deconstructs alphanumeric instrument identifiers into measured variables, functional modifiers, and loop sequence numbers in alignment with ISA-5.1 conventions.',
    keyPoints: [
      'Variable and functional modifier decomposition',
      'Signal type classification (electric, pneumatic, fieldbus, capillary)',
      'Mounting location identification (field, local panel, control room)',
      'Configurable rules for client-specific numbering standards'
    ]
  },
  {
    id: 'process-line-identification',
    title: 'Process Line Identification',
    summary: 'Extraction of piping line designations, nominal sizes, and material specifications.',
    description: 'Parses multi-segment line callouts and associates them with continuous graphical piping paths from equipment nozzles to downstream destinations.',
    keyPoints: [
      'Line number, size, fluid code, and piping class parsing',
      'Specification break and pipe reducer detection',
      'Insulation and heat tracing classification',
      'Alignment with project Piping Material Specifications (PMS)'
    ]
  },
  {
    id: 'multi-sheet-connectivity',
    title: 'Multi-Sheet Connectivity & Flow Tracing',
    summary: 'Automated pairing of off-page connectors across drawing packages.',
    description: 'Scans off-page continuation symbols, matches partner drawing references, and traces upstream and downstream fluid pathways across sheet boundaries to form an unbroken plant topology.',
    keyPoints: [
      'Automated pairing of off-page continuation arrows',
      'Detection of orphaned connectors and mismatched line continuations',
      'Upstream and downstream stream tracing through manifolds and bypasses',
      'Consistent flow direction preservation across sheets'
    ]
  },
  {
    id: 'control-loop-identification',
    title: 'Control Loop and Interlock Identification',
    summary: 'Mapping of dynamic control loops, cascade circuits, and safety interlocks.',
    description: 'Associates field sensors and transmitters with regulatory controllers, final control elements, and safety shutdown interlocks to compile structured control documentation.',
    keyPoints: [
      'Single-loop and cascade control topology mapping',
      'Split-range and ratio control relationship detection',
      'Safety Instrumented System (SIS) interlock tracing',
      'Solenoid and limit switch association for actuated valves'
    ]
  },
  {
    id: 'knowledge-graph',
    title: 'Engineering Knowledge Graph',
    summary: 'Interconnected property graph modeling plant entities and relationships.',
    description: 'Synthesizes extracted equipment, nozzles, lines, valves, and instruments into a unified semantic graph, replacing isolated spreadsheets with connected plant intelligence.',
    keyPoints: [
      'Unified relational graph connecting all drawing disciplines',
      'Multi-sheet global registry preventing duplicate entries',
      'Impact analysis across connected process units',
      'Direct visual traceability back to source drawing coordinates'
    ]
  },
  {
    id: 'validation-export',
    title: 'Automated Validation & Excel/CSV Export',
    summary: 'Rule-based quality checks and standardized multi-schedule deliverable generation.',
    description: 'Flags potential drafting discrepancies—such as missing continuation mates or specification mismatches—for engineer review before exporting harmonized schedules into formatted Excel and CSV workbooks.',
    keyPoints: [
      'Automated discrepancy checks against project rules',
      'Side-by-side visual review for engineering sign-off',
      'Concurrent export of 8 structured EPC deliverables',
      'Clean formatting compatible with plant engineering databases'
    ]
  }
];
