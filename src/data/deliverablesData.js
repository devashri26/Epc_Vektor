export const DELIVERABLES_LIST = [
  {
    id: 'instrument-index',
    name: 'Instrument Index',
    description: 'Structured register of plant instrumentation tags and attributes.',
    icon: 'Compass'
  },
  {
    id: 'io-list',
    name: 'I/O List',
    description: 'Organized input and output signal allocations for control systems.',
    icon: 'Cpu'
  },
  {
    id: 'control-loop',
    name: 'Control Loop',
    description: 'Structured mapping of connected control loop relationships.',
    icon: 'Activity'
  },
  {
    id: 'line-list',
    name: 'Line List',
    description: 'Organized schedule of process and utility piping lines.',
    icon: 'GitCommit'
  },
  {
    id: 'piping-mto',
    name: 'Piping MTO',
    description: 'Structured summary and itemized breakdown of piping components.',
    icon: 'Wrench'
  },
  {
    id: 'equipment-schedule',
    name: 'Equipment Schedule',
    description: 'Comprehensive directory of mechanical and process equipment.',
    icon: 'Box'
  }
];

export const TOOLS_OFFERING = [
  {
    id: 'instrument-index-tool',
    name: 'Instrument Index Generator',
    description: 'Generate structured instrument indexes directly from engineering drawings.',
    deliverable: 'Instrument Index',
    icon: 'Compass'
  },
  {
    id: 'io-list-tool',
    name: 'I/O List Generator',
    description: 'Organize control system I/O signal lists efficiently.',
    deliverable: 'I/O List',
    icon: 'Cpu'
  },
  {
    id: 'control-loop-tool',
    name: 'Control Loop Generator',
    description: 'Build structured control loop schedules from drawing data.',
    deliverable: 'Control Loop',
    icon: 'Activity'
  },
  {
    id: 'line-list-tool',
    name: 'Line List Generator',
    description: 'Create organized piping line lists for process and utility systems.',
    deliverable: 'Line List',
    icon: 'GitCommit'
  },
  {
    id: 'piping-mto-tool',
    name: 'Piping MTO Generator',
    description: 'Produce structured piping material take-offs from P&ID drawings.',
    deliverable: 'Piping MTO',
    icon: 'Wrench'
  },
  {
    id: 'equipment-schedule-tool',
    name: 'Equipment Schedule Generator',
    description: 'Compile consolidated equipment schedules across project sheets.',
    deliverable: 'Equipment Schedule',
    icon: 'Box'
  }
];

export const SERVICES_OFFERING = [
  {
    id: 'instrument-index-service',
    name: 'Instrument Index Preparation',
    description: 'Dedicated preparation of structured instrument index deliverables.'
  },
  {
    id: 'io-list-service',
    name: 'I/O List Preparation',
    description: 'Prepared control system I/O allocation schedules.'
  },
  {
    id: 'control-loop-service',
    name: 'Control Loop Preparation',
    description: 'Structured control loop documentation prepared for engineering review.'
  },
  {
    id: 'line-list-service',
    name: 'Line List Preparation',
    description: 'Organized piping line list documentation prepared for your project.'
  },
  {
    id: 'piping-mto-service',
    name: 'Piping MTO Preparation',
    description: 'Accurate piping material take-off preparation from drawings.'
  },
  {
    id: 'equipment-schedule-service',
    name: 'Equipment Schedule Preparation',
    description: 'Consolidated mechanical and process equipment schedules.'
  }
];
