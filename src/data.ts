// All portfolio content lives here. Source of truth: the resume in public/ plus the project list in the workspace CLAUDE.md.

export const profile = {
  name: 'Krisnananda Krupalu Mahapatra',
  shortName: 'Krisnananda Mahapatra',
  role: 'Software Engineer',
  location: 'Bhubaneswar, Odisha, India',
  tagline:
    'I build healthcare software, ERP systems and AI tooling, from React interfaces to gRPC services and the data pipelines that get hospitals live.',
  email: 'krisnamahapatra7@gmail.com',
  github: 'https://github.com/XCal1burGTR',
  linkedin: 'https://www.linkedin.com/in/krisnananda-mahapatra-3b3170243',
  resume: 'Krisnananda_Mahapatra_Resume.pdf',
};

export const stats = [
  { label: 'Years in software', value: '3+', note: 'since Aug 2023' },
  { label: 'Teams shipped with', value: '3', note: 'healthcare, IoT/AI, ERP' },
  { label: 'Servers managed', value: '10', note: 'production Frappe deployments' },
  { label: 'Anthropic courses', value: '7', note: 'Claude, MCP, agents' },
];

export const experience = [
  {
    id: 'tatvacare',
    company: 'Tatvacare',
    role: 'Software Engineer',
    period: 'Feb 2026 – Present',
    status: 'current' as const,
    points: [
      'Building the Hospital Information Management System for in-patient and out-patient workflows: registration, admission, discharge, billing and clinical documentation.',
      'Built a Python data-porting application that moves patient, service and master data into the database, setting up new hospital tenants and getting them live.',
      'Added AI agents to the porting tool to validate incoming data and flag wrong or inaccurate records.',
      'Designing gRPC microservices for low-latency, strongly typed communication between frontend clients and backend services.',
      'Working across billing, pharmacy and lab teams to keep IP/OP data consistent and compliant.',
    ],
    tags: ['React', 'Python', 'gRPC', 'AI agents', 'Healthcare'],
  },
  {
    id: 'genexa',
    company: 'Genexa Caretech Innovation',
    role: 'Software Engineer',
    period: 'May 2025 – Jan 2026',
    status: 'done' as const,
    points: [
      'Led end-to-end development and deployment of an internal HRMS.',
      'Engineered a Real-Time Location System for asset management, combining RFID with machine-learning models to automate tracking and improve inventory accuracy.',
      'Built chatbots and predictive report analysis on local LLMs with Ollama.',
      'Contributed React interfaces to a Health Information Management System.',
    ],
    tags: ['React', 'RFID / IoT', 'Machine learning', 'Ollama', 'LLMs'],
  },
  {
    id: 'soul',
    company: 'SOUL Limited',
    role: 'Software Engineer',
    period: 'Aug 2023 – Apr 2025',
    status: 'done' as const,
    points: [
      'Designed, built and deployed custom Frappe and ERPNext applications for institutional projects.',
      'Managed deployment and maintenance of Frappe applications across 10 servers.',
      'Wrote automated error-detection programs over large Excel datasets, improving data accuracy.',
      'Built real-time YOLOv8 crowd and vehicle detection for video analytics.',
      'Delivered a proof of concept for integrated client, labour and payroll management on Frappe.',
    ],
    tags: ['Frappe / ERPNext', 'YOLOv8', 'Linux', 'Python'],
  },
];

export const skills = [
  { group: 'Languages', items: ['Python', 'JavaScript', 'SQL'] },
  { group: 'Frontend', items: ['React', 'HTML', 'CSS'] },
  { group: 'Backend & APIs', items: ['FastAPI', 'Node.js', 'Express', 'GraphQL', 'gRPC', 'REST'] },
  { group: 'ERP & frameworks', items: ['Frappe / ERPNext'] },
  { group: 'Databases', items: ['PostgreSQL'] },
  { group: 'ML & computer vision', items: ['YOLOv8', 'CNN', 'Deep learning', 'scikit-learn', 'PCA'] },
  { group: 'AI & LLMs', items: ['Generative AI', 'Ollama', 'Local LLMs', 'MCP', 'Claude agents & subagents'] },
  { group: 'DevOps & tools', items: ['Linux', 'Git', 'Multi-server deployment', 'Claude Code', 'Cursor', 'VS Code'] },
];

export interface Project {
  name: string;
  summary: string;
  tags: string[];
  live?: string;
  code?: string;
  note?: string;
}

export const projects: Project[] = [
  {
    name: 'Xtremisx UI',
    summary:
      'A React 19 + Tailwind v4 component library of about 70 accessible components with light/dark, eight accents and a glass effect. It ships as a Module Federation remote, an npm package and a catalogue site, and this portfolio is built from it.',
    tags: ['React', 'Tailwind v4', 'Module Federation', 'Design system'],
    live: 'https://xcal1burgtr.github.io/ui_library/',
  },
  {
    name: 'Network Scanner',
    summary:
      'A LAN scanner with a web UI that finds every device on the network, says what each probably is and why, and flags new arrivals. The live demo runs the real UI on sample data.',
    tags: ['FastAPI', 'Scapy', 'JavaScript'],
    live: 'https://xcal1burgtr.github.io/network_scanner/',
    note: 'Demo uses sample data; scanning a real LAN needs the local Python backend.',
  },
  {
    name: 'WackyWok',
    summary:
      'A responsive food-ordering site for an Indian-Chinese fusion restaurant: category menu, persistent cart, delivery or takeaway checkout, saved addresses and profile.',
    tags: ['React', 'Vite'],
    code: 'https://github.com/XCal1burGTR/wackywok_restaurant_app',
  },
  {
    name: 'Shop Management POS',
    summary: 'A desktop point-of-sale application for retail and communications shops.',
    tags: ['Electron', 'React', 'Vite'],
    code: 'https://github.com/XCal1burGTR/shop_management_pos',
  },
  {
    name: 'Implant Care Portal',
    summary:
      'A multi-role prototype (patient, dentist, manufacturer, lender, operations) of a dental implant journey with transparent pricing, EMI plans and milestone-based fund release.',
    tags: ['Next.js', 'Prisma', 'PostgreSQL'],
    note: 'Private repository.',
  },
  {
    name: 'Dropwave',
    summary: 'A desktop app to download YouTube audio and video and play them from a music library.',
    tags: ['Electron'],
    note: 'Private repository.',
  },
  {
    name: 'Frappe / ERPNext install guides',
    summary: 'Step-by-step guides for installing Frappe and ERPNext v14 and v15, post-install configuration and licensing.',
    tags: ['Frappe', 'Linux', 'Docs'],
    code: 'https://github.com/XCal1burGTR/frappe-guides',
  },
];

export const education = [
  { school: 'Odisha University of Technology and Research', degree: 'M.Tech, Information Technology', meta: 'Bhubaneswar · June 2023 · CGPA 8.44' },
  { school: 'Government College of Engineering, Kalahandi', degree: 'B.Tech, Computer Science and Engineering', meta: 'Bhawanipatna · August 2019 · CGPA 6.72' },
];

export const certifications = {
  anthropic: [
    'Claude 101',
    'Claude Code 101',
    'Claude Code in Action',
    'Introduction to Claude Cowork',
    'Introduction to Agent Skills',
    'Introduction to Subagents',
    'Introduction to Model Context Protocol (MCP)',
  ],
  other: ['Cyber Security Internship, Acmegrade (IIT Bombay certified), 2023', 'Artificial Intelligence, Samsung Innovative Campus (CTTC certified), 2023'],
};
