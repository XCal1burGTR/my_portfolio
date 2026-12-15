// All portfolio content lives here. Source of truth: the resume in public/ plus the project list in the workspace CLAUDE.md.

export const profile = {
  name: 'Krisnananda Mahapatra',
  fullName: 'Krisnananda Krupalu Mahapatra',
  role: 'Software Engineer',
  location: 'Bhubaneswar, Odisha, India',
  intro:
    'I work on hospital information systems at Tatvacare: React interfaces, Node.js and gRPC services, and the data tooling that gets new hospitals live. Before that I built ERP, IoT and machine-learning systems.',
  email: 'krisnamahapatra7@gmail.com',
  github: 'https://github.com/XCal1burGTR',
  linkedin: 'https://www.linkedin.com/in/krisnananda-mahapatra-3b3170243',
  resume: 'Krisnananda_Mahapatra_Resume.pdf',
};

export const experience = [
  {
    id: 'tatvacare',
    company: 'Tatvacare',
    role: 'Software Engineer',
    period: 'Feb 2026 – Present',
    points: [
      'Building the React frontend and Node.js services of the hospital information system for in-patient and out-patient workflows: registration, admission, discharge, billing and clinical documentation.',
      'Built a Python data-porting application that moves patient, service and master data into the database, setting up new hospital tenants and getting them live.',
      'Added AI agents to the porting tool to validate incoming data and flag wrong or inaccurate records.',
      'Designing gRPC microservices in Node.js and Express for low-latency, strongly typed communication between frontend clients and backend services.',
      'Working with the billing, pharmacy and lab teams to keep IP/OP data consistent and compliant.',
    ],
    stack: 'React, Node.js, Express, gRPC, Python',
  },
  {
    id: 'genexa',
    company: 'Genexa Caretech Innovation',
    role: 'Software Engineer',
    period: 'May 2025 – Jan 2026',
    points: [
      'Led end-to-end development and deployment of an internal HRMS.',
      'Engineered a real-time location system for asset management, combining RFID with machine-learning models to automate tracking and improve inventory accuracy.',
      'Built chatbots and predictive report analysis on local LLMs with Ollama.',
      'Contributed React interfaces to a health information management system.',
    ],
    stack: 'React, RFID, machine learning, Ollama',
  },
  {
    id: 'soul',
    company: 'SOUL Limited',
    role: 'Software Engineer',
    period: 'Aug 2023 – Apr 2025',
    points: [
      'Designed, built and deployed custom Frappe and ERPNext applications for institutional projects.',
      'Managed deployment and maintenance of Frappe applications across 10 servers.',
      'Wrote automated error-detection programs over large Excel datasets, improving data accuracy.',
      'Built real-time YOLOv8 crowd and vehicle detection for video analytics.',
      'Delivered a proof of concept for integrated client, labour and payroll management on Frappe.',
    ],
    stack: 'Frappe / ERPNext, Python, YOLOv8, Linux',
  },
];

export interface Project {
  name: string;
  summary: string;
  stack: string;
  live?: string;
  code?: string;
  note?: string;
}

export const projects: Project[] = [
  {
    name: 'Xtremisx UI',
    summary:
      'A component library of about 70 accessible React components with light and dark themes, eight accents and a glass effect. It ships as a Module Federation remote, an npm package and a catalogue site. This portfolio is built from it.',
    stack: 'React 19, Tailwind v4, Module Federation',
    live: 'https://xcal1burgtr.github.io/ui_library/',
  },
  {
    name: 'Frappe Guides',
    summary:
      'Step-by-step guides for installing and running Frappe and ERPNext versions 14, 15 and 16 on Ubuntu, each with a development setup and a production setup (nginx, supervisor, multitenancy, SSL).',
    stack: 'Docusaurus, React, MDX, GitHub Actions',
    live: 'https://xcal1burgtr.github.io/frappe-guides/',
    code: 'https://github.com/XCal1burGTR/frappe-guides',
  },
  {
    name: 'Network Scanner',
    summary:
      'A LAN scanner with a web UI that finds every device on the network, says what each probably is and why, and flags new arrivals.',
    stack: 'FastAPI, Scapy, JavaScript',
    live: 'https://xcal1burgtr.github.io/network_scanner/',
    note: 'The demo runs on sample data. Scanning a real network needs the local Python backend.',
  },
  {
    name: 'Obsidian (Android app)',
    summary:
      "An Android app that downloads video and audio from supported sites and plays them in its own video and music player. It has a resumable download queue running as a foreground service, a share-sheet target, and a library that reads the phone's media.",
    stack: 'Kotlin, Jetpack Compose, Media3, Room, yt-dlp',
    note: 'Private repository. Distributed as a signed APK.',
  },
  {
    name: 'Shop Management POS',
    summary: 'A desktop point-of-sale application for retail and communications shops.',
    stack: 'Electron, React, Vite',
    code: 'https://github.com/XCal1burGTR/shop_management_pos',
  },
  {
    name: 'Implant Care Portal',
    summary:
      'A multi-role prototype (patient, dentist, manufacturer, lender, operations) of a dental implant journey with transparent pricing, EMI plans and milestone-based fund release.',
    stack: 'Next.js, Prisma, PostgreSQL',
    note: 'Private repository.',
  },
  {
    name: 'Dropwave',
    summary: 'A desktop app to download YouTube audio and video and play them from a music library.',
    stack: 'Electron',
    note: 'Private repository.',
  },
];

export const skills = [
  { group: 'Languages', items: 'Python, JavaScript, SQL' },
  { group: 'Frontend', items: 'React, HTML, CSS' },
  { group: 'Backend and APIs', items: 'FastAPI, Node.js, Express, GraphQL, gRPC, REST' },
  { group: 'ERP and databases', items: 'Frappe / ERPNext, PostgreSQL' },
  { group: 'ML and computer vision', items: 'YOLOv8, CNN, deep learning, scikit-learn, PCA' },
  { group: 'AI and LLMs', items: 'Generative AI, Ollama, local LLMs, Model Context Protocol, Claude agents and subagents' },
  { group: 'DevOps and tools', items: 'Linux, Git, multi-server deployment, Claude Code, Cursor, VS Code' },
];

export const education = [
  { school: 'Odisha University of Technology and Research', degree: 'M.Tech, Information Technology', meta: 'Bhubaneswar, June 2023, CGPA 8.44' },
  { school: 'Government College of Engineering, Kalahandi', degree: 'B.Tech, Computer Science and Engineering', meta: 'Bhawanipatna, August 2019, CGPA 6.72' },
];

export const certifications = [
  'Anthropic Academy (2026): Claude 101, Claude Code 101, Claude Code in Action, Introduction to Claude Cowork, Introduction to Agent Skills, Introduction to Subagents, Introduction to Model Context Protocol',
  'Cyber Security Internship, Acmegrade (IIT Bombay certified), April 2023',
  'Artificial Intelligence, Samsung Innovative Campus (CTTC certified), April 2023',
];
