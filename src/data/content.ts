export const SITE = {
  name: 'Vidyutek Solutions',
  shortName: 'Vidyutek',
  domain: 'vidyutek.in',
  tagline: 'Engineering Intelligent Enterprises',
  alternates: [
    'Powering the Intelligent Enterprise',
    'Where Industry Meets Intelligence',
  ],
  positioning:
    'Vidyutek Solutions is an enterprise technology company that applies AI, cloud and automation to the way industry actually runs.',
  announcement: {
    badge: 'NEW',
    text: 'Solar module image backup and retrieval',
    href: '/products/solar-image-vault',
  },
  newsletterLine: 'Make the first move useful.',
}

export const NAV_MENUS = [
  {
    label: 'Solutions',
    href: '/solutions',
    items: [
      {
        title: 'Services Overview',
        desc: 'From strategy to running systems',
        href: '/solutions',
      },
      {
        title: 'Artificial Intelligence',
        desc: 'AI that earns its place in your business',
        href: '/solutions/ai',
      },
      {
        title: 'Cloud',
        desc: 'Cloud that is secure, resilient and cost-aware',
        href: '/solutions/cloud',
      },
      {
        title: 'Automation',
        desc: 'Let your people do work that needs people',
        href: '/solutions/automation',
      },
      {
        title: 'Enterprise Solutions',
        desc: 'Software shaped to your business, not the other way round',
        href: '/solutions/enterprise',
      },
    ],
  },
  {
    label: 'Products',
    href: '/products/solar-image-vault',
    items: [
      {
        title: 'Solar Image Vault',
        desc: 'Cloud-based automatic backup and image retrieval for solar module manufacturing',
        href: '/products/solar-image-vault',
      },
    ],
  },
  /*
  {
    label: 'Industries',
    href: '/industries',
    items: [
      { title: 'Manufacturing', desc: 'Smarter lines, clearer decisions', href: '/industries/manufacturing' },
      { title: 'Solar & Energy', desc: 'Data discipline for the energy transition', href: '/industries/solar-energy' },
      { title: 'Oil & Gas', desc: 'Visibility where the stakes are high', href: '/industries/oil-gas' },
      { title: 'Hospitality', desc: 'Effortless for guests, efficient for teams', href: '/industries/hospitality' },
      { title: 'Logistics', desc: 'Know where everything is', href: '/industries/logistics' },
      { title: 'Healthcare', desc: 'More time for care', href: '/industries/healthcare' },
      { title: 'BFSI', desc: 'Accuracy and control at scale', href: '/industries/bfsi' },
      { title: 'Public Sector', desc: 'Services citizens can rely on', href: '/industries/public-sector' },
    ],
  },
  */
  {
    label: 'Company',
    href: '/about',
    items: [
      { title: 'About Us', desc: 'Technology with a sense of purpose', href: '/about' },
      { title: 'Careers', desc: 'Build things that matter', href: '/careers' },
    ],
  },
  /*
  {
    label: 'Resources',
    href: '/insights',
    items: [
      { title: 'Blog & Insights', desc: 'Practical thinking for enterprise leaders', href: '/insights' },
      { title: 'FAQs', desc: 'Everything worth knowing', href: '/faqs' },
    ],
  },
  */
]

export const FUNCTION_TABS = [
  {
    id: 'operations',
    tab: 'Operations',
    problemTag: 'Approval delays',
    cardLine: 'Route, track and escalate approvals automatically.',
    workflowNodes: ['Request Triggered', 'Policy Check', 'Auto-Route & Escalate', 'Audit Logged'],
    statusLabel: 'Live Workflow Routing',
  },
  {
    id: 'production',
    tab: 'Production & Quality',
    problemTag: 'Traceability gaps',
    cardLine: "Find any unit's record and inspection images quickly.",
    workflowNodes: ['Inspection Station', 'Auto Capture', 'Indexed Storage', 'Serial Lookup'],
    statusLabel: 'Line Traceability Active',
  },
  {
    id: 'sales',
    tab: 'Sales & Marketing',
    problemTag: 'Lost follow-ups',
    cardLine: 'Keep every lead, task and next step in one place.',
    workflowNodes: ['Lead Captured', 'Owner Assigned', 'Next-Step Reminder', 'Pipeline Synced'],
    statusLabel: 'Pipeline Continuity',
  },
  {
    id: 'finance',
    tab: 'Finance',
    problemTag: 'Manual reconciliation',
    cardLine: 'Extract, match and verify documents with less typing.',
    workflowNodes: ['Invoice Ingested', 'Field Extraction', 'PO & GRN Match', 'Exception Flag'],
    statusLabel: 'Document Verification',
  },
  {
    id: 'support',
    tab: 'Customer Support',
    problemTag: 'Slow responses',
    cardLine: 'Give teams instant answers from approved knowledge.',
    workflowNodes: ['Query Received', 'Policy Retrieval', 'Drafted Answer', 'Human Handoff'],
    statusLabel: 'Approved Knowledge Base',
  },
]

export const OPERATING_MANIFESTO = [
  {
    num: '01',
    title: 'Understand the business.',
    desc: 'Start with how work actually happens.',
    tag: 'Begin with the work',
  },
  {
    num: '02',
    title: 'Build intelligence into it.',
    desc: 'Put AI inside workflows, not in another disconnected tool.',
    tag: 'Embed the intelligence',
  },
  {
    num: '03',
    title: 'Improve what matters.',
    desc: 'Scale what delivers measurable impact.',
    tag: 'Scale the impact',
  },
]

export const VIDYUTEK_FRAMEWORK = [
  {
    num: '01',
    title: 'Intelligent Operations',
    desc: 'Modernise workflows and remove repetitive work.',
  },
  {
    num: '02',
    title: 'Intelligent Decisions',
    desc: 'Give teams live insights, predictions and recommendations.',
  },
  {
    num: '03',
    title: 'Intelligent Workforce',
    desc: 'Equip people with copilots and knowledge assistants.',
  },
]

export const WHY_VIDYUTEK = [
  {
    title: 'Faster decisions',
    desc: 'Reliable business context at the moment of action.',
  },
  {
    title: 'Lower friction',
    desc: 'Fewer handoffs between fragmented tools.',
  },
  {
    title: 'Compounding capability',
    desc: 'Governed systems your teams can reuse and scale.',
  },
]

export const CAPABILITIES = [
  {
    id: 'ai',
    title: 'AI',
    line: 'Design AI around the way you work.',
    bullets: ['Assistants', 'AI agents', 'Computer vision', 'Predictions'],
    href: '/solutions/ai',
  },
  {
    id: 'cloud',
    title: 'Cloud',
    line: 'Build a secure foundation for your data and systems.',
    bullets: ['Migration', 'DevOps', 'Backup', 'Managed cloud'],
    href: '/solutions/cloud',
  },
  {
    id: 'automation',
    title: 'Automation',
    line: 'Keep work moving without manual chasing.',
    bullets: ['Workflows', 'RPA', 'Machine data', 'Integrations'],
    href: '/solutions/automation',
  },
]

export const TRANSFORMATION_PROCESS = [
  {
    step: '01',
    title: 'Assess',
    desc: 'Understand your business, workflows and opportunities.',
  },
  {
    step: '02',
    title: 'Architect',
    desc: 'Plan the strategy and solution design.',
  },
  {
    step: '03',
    title: 'Activate',
    desc: 'Deploy across systems and teams, with training.',
  },
  {
    step: '04',
    title: 'Scale',
    desc: 'Optimise and extend what has proved its value.',
  },
]

export const VIDYUTEK_AGENTS = [
  {
    id: 'research',
    name: 'Research',
    desc: 'Gathers and summarises information.',
    input: 'Technical specs, vendor sheets, and regulatory updates',
    output: 'Structured executive brief with cited internal sources',
  },
  {
    id: 'operations',
    name: 'Operations',
    desc: 'Tracks tasks and flags delays.',
    input: 'Approval queues, plant shift logs, and SLA thresholds',
    output: 'Escalation alert before bottlenecks stall production',
  },
  {
    id: 'customer',
    name: 'Customer',
    desc: 'Answers routine queries and hands over complex ones.',
    input: 'Incoming support tickets and warranty status checks',
    output: 'Verified response or full-context escalation to an agent',
  },
  {
    id: 'knowledge',
    name: 'Knowledge',
    desc: 'Finds answers in company documents.',
    input: 'SOPs, engineering manuals, HR policies, and past logs',
    output: 'Exact paragraph and document reference in seconds',
  },
  {
    id: 'decision',
    name: 'Decision',
    desc: 'Highlights risks and suggests next actions for approval.',
    input: 'Inventory levels, demand forecasts, and supplier lead times',
    output: 'Recommended action plan queued for human sign-off',
  },
]

export interface IndustryItem {
  slug: string
  name: string
  homeLine: string
  headline: string
  challenges?: string[]
  whatWeBuild: string[]
  outcomes?: string[]
  featuredOnHome: boolean
}

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: 'manufacturing',
    name: 'Manufacturing',
    homeLine: 'Operations that learn.',
    headline: 'Smarter lines, clearer decisions',
    challenges: ['Unplanned downtime', 'Quality variation', 'Paper records', 'Disconnected machines'],
    whatWeBuild: ['Traceability', 'Vision inspection', 'Maintenance prediction', 'Production dashboards'],
    outcomes: ['Less downtime', 'Fewer defects', 'Faster root-cause analysis'],
    featuredOnHome: true,
  },
  {
    slug: 'solar-energy',
    name: 'Solar & Energy',
    homeLine: 'Every module, traceable.',
    headline: 'Data discipline for the energy transition',
    challenges: ['Large image volumes', 'Warranty claims', 'Scattered plant data'],
    whatWeBuild: ['Image backup and retrieval', 'Module traceability', 'Defect analytics', 'Plant monitoring'],
    outcomes: ['Faster claim response', 'Stronger audit readiness'],
    featuredOnHome: true,
  },
  {
    slug: 'oil-gas',
    name: 'Oil & Gas',
    homeLine: 'Visibility where stakes are high.',
    headline: 'Visibility where the stakes are high',
    challenges: ['Remote assets', 'Safety compliance', 'Manual inspection', 'Fragmented reporting'],
    whatWeBuild: ['Asset monitoring', 'Digital inspection apps', 'Predictive maintenance', 'Station locator and retail apps'],
    outcomes: ['Safer operations', 'Quicker reporting', 'Better asset uptime'],
    featuredOnHome: true,
  },
  {
    slug: 'hospitality',
    name: 'Hospitality',
    homeLine: 'Service that feels effortless.',
    headline: 'Effortless for guests, efficient for teams',
    challenges: ['Slow responses', 'Manual coordination', 'Uneven service', 'Pricing pressure'],
    whatWeBuild: ['AI guest assistants', 'Booking and housekeeping automation', 'Feedback analysis', 'Revenue dashboards'],
    outcomes: ['Faster service', 'Lower workload', 'Better guest experience'],
    featuredOnHome: true,
  },
  {
    slug: 'logistics',
    name: 'Logistics',
    homeLine: 'Signals into action.',
    headline: 'Know where everything is',
    whatWeBuild: ['Shipment tracking', 'Warehouse workflows', 'Proof-of-delivery apps', 'Route analytics'],
    featuredOnHome: true,
  },
  {
    slug: 'healthcare',
    name: 'Healthcare',
    homeLine: 'More time for care.',
    headline: 'More time for care',
    whatWeBuild: ['Appointment and records workflows', 'Document processing', 'Secure cloud systems'],
    featuredOnHome: true,
  },
  {
    slug: 'bfsi',
    name: 'BFSI',
    homeLine: 'Accuracy and control at scale.',
    headline: 'Accuracy and control at scale',
    whatWeBuild: ['Onboarding workflows', 'Payout platforms', 'Document verification', 'Audit trails'],
    featuredOnHome: false,
  },
  {
    slug: 'public-sector',
    name: 'Public Sector',
    homeLine: 'Services citizens can rely on.',
    headline: 'Services citizens can rely on',
    whatWeBuild: ['Citizen portals', 'Workflow digitisation', 'Reporting dashboards'],
    featuredOnHome: false,
  },
]

export const FAQS = [
  {
    q: 'What does Vidyutek do?',
    a: 'We design and build AI, cloud, automation and custom enterprise solutions.',
  },
  {
    q: 'Where should we start?',
    a: 'With an assessment that ranks opportunities by value and effort.',
  },
  {
    q: 'Are solutions customised?',
    a: 'Yes, around your processes and goals.',
  },
  {
    q: 'Can you integrate with our existing systems?',
    a: 'We review them first and plan the connection through APIs or other suitable methods.',
  },
  {
    q: 'Do we need to be AI-ready?',
    a: 'No. Data readiness is part of the assessment.',
  },
  {
    q: 'How long does a project take?',
    a: 'It depends on scope. We share a timeline after discovery.',
  },
]

export const ENGAGEMENT_MODELS = [
  {
    title: 'Consulting sprint',
    desc: 'A short assessment with a prioritised roadmap.',
  },
  {
    title: 'Project delivery',
    desc: 'A defined scope, milestones and handover.',
  },
  {
    title: 'Dedicated team',
    desc: 'Engineers who work as an extension of yours.',
  },
  {
    title: 'Managed services',
    desc: 'We monitor, maintain and improve what is live.',
  },
]

export const AI_SERVICES = [
  {
    title: 'AI strategy and readiness',
    desc: 'Identify use cases, check data quality and rank them by value and effort.',
  },
  {
    title: 'Generative AI and enterprise assistants',
    desc: 'Secure assistants that answer from your policies, manuals and records.',
  },
  {
    title: 'AI agents',
    desc: 'Systems that carry out multi-step tasks, with human approval where it matters.',
  },
  {
    title: 'Computer vision',
    desc: 'Visual inspection, defect detection, safety monitoring and image classification.',
  },
  {
    title: 'Predictive analytics',
    desc: 'Demand forecasting, maintenance prediction and risk scoring.',
  },
  {
    title: 'Document intelligence',
    desc: 'Extract and verify data from invoices, forms and reports.',
  },
]

export const CLOUD_SERVICES = [
  {
    title: 'Cloud consulting',
    desc: 'Architecture, platform selection and cost estimates.',
  },
  {
    title: 'Migration',
    desc: 'Phased movement of applications and data, with rollback plans.',
  },
  {
    title: 'Cloud-native development',
    desc: 'Scalable applications, APIs and microservices.',
  },
  {
    title: 'DevOps',
    desc: 'Automated build, test and release pipelines.',
  },
  {
    title: 'Backup and disaster recovery',
    desc: 'Scheduled backups, tested restores and defined recovery targets.',
  },
  {
    title: 'Security and compliance',
    desc: 'Identity management, encryption, logging and reviews.',
  },
  {
    title: 'Managed cloud',
    desc: 'Monitoring, patching and cost optimisation.',
  },
]

export const AUTOMATION_SERVICES = [
  {
    title: 'Business process automation',
    desc: 'Approvals, procurement, HR and finance workflows.',
  },
  {
    title: 'Robotic process automation',
    desc: 'Bots for rule-based tasks across older systems.',
  },
  {
    title: 'Intelligent automation',
    desc: 'AI combined with workflows to handle documents and exceptions.',
  },
  {
    title: 'Industrial data automation',
    desc: 'Collect data from machines and testers into one view.',
  },
  {
    title: 'System integration',
    desc: 'Connect ERP, CRM, MES and custom applications.',
  },
  {
    title: 'Dashboards and alerts',
    desc: 'Live reporting with notifications when limits are crossed.',
  },
]

export const ENTERPRISE_SOLUTIONS = [
  'Custom CRM and sales management',
  'ERP modules and integrations',
  'Production, quality and traceability systems',
  'Vendor, dealer and customer portals',
  'Field service and mobile workforce apps',
  'Commission, payout and billing platforms',
  'Management dashboards and analytics',
]

export const ENTERPRISE_DELIVERY_PROCESS = [
  { step: '01', title: 'Discover', desc: 'Workshops, process mapping and success measures.' },
  { step: '02', title: 'Design', desc: 'Prototypes and architecture, approved before build.' },
  { step: '03', title: 'Build', desc: 'Short cycles with regular demonstrations.' },
  { step: '04', title: 'Deploy', desc: 'Data migration, training and controlled rollout.' },
  { step: '05', title: 'Improve', desc: 'Support, enhancements and performance reviews.' },
]

export const SOLAR_IMAGE_VAULT = {
  headline: 'Every module has a story. Keep the evidence.',
  subheadline: 'Cloud-based automatic backup and image retrieval for solar module manufacturing.',
  problem:
    'Inspection images pile up on local machines. Storage fills, drives fail, and finding one module’s record during a quality claim can take far too long.',
  solution:
    'A service that picks up new images from production systems, backs them up to the cloud and makes them searchable.',
  features: [
    'Automatic upload from watched folders',
    'Search by module serial number, date or line',
    'Secure cloud storage with role-based access',
    'Retry and queueing when the network drops',
    'Upload status, logs and alerts',
    'Retention rules to manage storage cost',
  ],
  howItWorks: [
    'Inspection station',
    'Auto capture from folder',
    'Secure upload',
    'Indexed storage',
    'Search and download',
  ],
  whoItIsFor: 'Module manufacturers, quality teams, plant IT and after-sales teams.',
  cta: 'Request a Demo',
}

export const INSIGHTS_ARTICLES = [
  {
    slug: 'where-should-a-manufacturer-start-with-ai',
    title: 'Where should a manufacturer start with AI?',
    category: 'Artificial Intelligence',
    summary:
      'Start with how work actually happens on the shop floor. Rank opportunities by value, data readiness, and operational friction before writing code.',
    points: [
      'Audit repetitive bottlenecks such as manual visual inspection, paper logs, and approval delays.',
      'Assess data availability from existing machines, testers, and ERP/MES systems.',
      'Pilot a single workflow with measurable outcomes before scaling across lines.',
    ],
  },
  {
    slug: 'what-to-check-before-moving-to-the-cloud',
    title: 'What to check before moving to the cloud',
    category: 'Cloud',
    summary:
      'Phased cloud movement requires clear architecture, cost visibility, rollback plans, and tested restore targets before workloads leave the plant.',
    points: [
      'Map application dependencies, latency requirements, and plant-to-cloud connectivity.',
      'Define identity management, encryption, logging, and retention rules early.',
      'Establish scheduled backups and tested disaster recovery targets with clear cost estimates.',
    ],
  },
  {
    slug: 'five-processes-worth-automating-first',
    title: 'Five processes worth automating first',
    category: 'Automation',
    summary:
      'Manual entry, chasing approvals, and copying between disconnected systems cost more than they appear to. Here are the high-leverage starting points.',
    points: [
      'Approval routing and escalation across procurement, HR, and finance.',
      'Invoice and document extraction with PO/GRN verification.',
      'Machine and tester data collection into a unified operational view.',
      'Lead follow-up tracking and task handoffs across sales teams.',
      'Customer support routing backed by approved company knowledge.',
    ],
  },
  {
    slug: 'why-solar-module-image-traceability-matters',
    title: 'Why solar module image traceability matters',
    category: 'Solar & Energy',
    summary:
      'When inspection images pile up on local machines, drives fail and warranty claim lookups stall. Indexed cloud backup turns raw images into audit-ready evidence.',
    points: [
      'Automatic upload from watched folders prevents local disk saturation and data loss.',
      'Queueing and retry mechanisms keep uploads resilient when plant networks drop.',
      'Instant search by module serial number, date, or production line accelerates quality claims.',
    ],
  },
]
