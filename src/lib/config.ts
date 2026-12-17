// Portfolio Configuration
// Update this file with your personal information to customize the portfolio

export const config = {
  // Personal Information
  personal: {
    name: 'Mohit Gupta',
    title: 'Software Engineer Lead',
    subtitle: 'AI/LLM Engineering • Backend & Cloud Native',
    location: 'Gurgaon, India',
    email: 'mgupt1802@gmail.com',
    phone: '+91 9529929045',
    linkedin: 'https://linkedin.com/in/guptamohit004',
    github: 'https://github.com/mgupt1802',
    portfolio: 'https://portfolio-gamma.vercel.app',
    summary: `Software Engineer Lead with 5+ years in healthcare technology, building AI-assisted engineering workflows on a foundation of high-scale backend and cloud systems (Java, Python, Spring Boot, Kafka, AWS). Leads a 5-engineer team applying LLMs to code review and automation. Built a Hackathon-winning LLM vulnerability fixer adopted by 50+ engineers. Now looking to deepen AI/LLM platform work while staying close to backend and cloud delivery.`,
    availability: 'Open for Freelance & Contract Work',
  },

  // SEO & Meta
  seo: {
    title: 'Mohit Gupta | Software Engineer Lead | AI/LLM & Cloud Native',
    description: 'Software Engineer Lead with 5+ years building AI-assisted engineering workflows, cloud-native platforms, and scalable backend systems. Expert in Java, Spring Boot, Kubernetes, AI/LLM Engineering.',
    keywords: 'Software Engineer, AI Engineer, LLM, Spring Boot, Kubernetes, Cloud Native, Backend, Freelance',
    ogImage: '/og-image.png',
  },

  // Navigation
  nav: {
    links: [
      { label: 'About', href: '#about' },
      { label: 'Skills', href: '#skills' },
      { label: 'Experience', href: '#experience' },
      { label: 'Projects', href: '#projects' },
      { label: 'Contact', href: '#contact' },
    ],
  },

  // About Section
  about: {
    headline: 'Building Production-Ready Systems at Scale',
    skills: [
      { name: 'Java / Spring Boot', level: 95, category: 'Backend' },
      { name: 'Kubernetes / Docker', level: 90, category: 'DevOps' },
      { name: 'CI/CD (GitHub Actions)', level: 90, category: 'DevOps' },
      { name: 'Python / TypeScript', level: 85, category: 'Backend' },
      { name: 'React / Next.js', level: 80, category: 'Frontend' },
      { name: 'AI / LLM Engineering', level: 85, category: 'AI' },
      { name: 'PostgreSQL / Redis', level: 85, category: 'Database' },
      { name: 'Observability (Prometheus/Grafana)', level: 80, category: 'DevOps' },
      { name: 'System Design / Architecture', level: 90, category: 'Architecture' },
      { name: 'MCP / Agent Protocols', level: 80, category: 'AI' },
    ],
    highlights: [
      { icon: '☁️', title: 'Cloud Native', desc: 'K8s, Helm, Kustomize, AWS' },
      { icon: '🔄', title: 'GitOps & CI/CD', desc: 'GitHub Actions, ArgoCD, Jenkins' },
      { icon: '🤖', title: 'AI Engineering', desc: 'MCP, RAG, LLM Evals, RLHF' },
      { icon: '📊', title: 'Observability', desc: 'Prometheus, Grafana, OpenTelemetry' },
    ],
  },

  // Skills Section
  skills: {
    categories: [
      {
        category: 'AI / LLM Engineering',
        icon: '🤖',
        color: 'from-purple-500 to-pink-500',
        skills: [
          { name: 'LLM Integration & Evaluation', proficiency: 90 },
          { name: 'Prompt Engineering', proficiency: 88 },
          { name: 'AI-Assisted Code Review', proficiency: 85 },
          { name: 'AI-Driven Workflow Automation', proficiency: 85 },
          { name: 'RLHF Fundamentals', proficiency: 80 },
          { name: 'AI Training Data Review / Annotation', proficiency: 82 },
        ],
      },
      {
        category: 'Languages',
        icon: '💻',
        color: 'from-blue-500 to-cyan-500',
        skills: [
          { name: 'Java', proficiency: 95 },
          { name: 'Python', proficiency: 90 },
          { name: 'JavaScript / TypeScript', proficiency: 88 },
          { name: 'SQL', proficiency: 85 },
          { name: 'HTML / CSS', proficiency: 85 },
        ],
      },
      {
        category: 'Backend & Web',
        icon: '⚙️',
        color: 'from-emerald-500 to-teal-500',
        skills: [
          { name: 'Spring Boot / Microservices', proficiency: 95 },
          { name: 'REST APIs', proficiency: 90 },
          { name: 'Node.js / Express.js', proficiency: 85 },
          { name: 'React.js / Next.js', proficiency: 85 },
        ],
      },
      {
        category: 'Cloud & DevOps',
        icon: '☁️',
        color: 'from-amber-500 to-orange-500',
        skills: [
          { name: 'AWS (EC2, S3, Lambda, Step Functions, Route 53)', proficiency: 90 },
          { name: 'Docker / Kubernetes', proficiency: 90 },
          { name: 'GitHub Actions / Jenkins', proficiency: 90 },
          { name: 'JFrog Artifactory', proficiency: 85 },
        ],
      },
      {
        category: 'Data & Streaming',
        icon: '📊',
        color: 'from-rose-500 to-fuchsia-500',
        skills: [
          { name: 'Apache Kafka', proficiency: 90 },
          { name: 'Apache Airflow', proficiency: 85 },
          { name: 'MongoDB', proficiency: 85 },
          { name: 'MySQL / PostgreSQL', proficiency: 88 },
          { name: 'Redis', proficiency: 85 },
        ],
      },
      {
        category: 'Engineering Practices',
        icon: '🏗️',
        color: 'from-indigo-500 to-violet-500',
        skills: [
          { name: 'System Design', proficiency: 90 },
          { name: 'OOP / SOLID', proficiency: 90 },
          { name: 'SonarQube', proficiency: 85 },
          { name: 'JUnit / Mockito', proficiency: 88 },
          { name: 'Postman / Jira / Agile', proficiency: 90 },
        ],
      },
    ],
    exploring: [
      'MCP Server Ecosystem',
      'Local LLMs (Ollama/vLLM)',
      'Rust for Systems Programming',
      'Platform Engineering / IDP',
      'GitOps with Flux v2',
      'OpenTelemetry / OTel',
      'eBPF / Cilium',
      'WebAssembly (WASM) in K8s',
    ],
  },

  // Experience Section
  experience: [
    {
      role: 'Software Engineer Lead',
      company: 'Healthcare Technology Company',
      period: 'Aug 2026 — Present',
      location: 'Gurgaon, India',
      description: 'Leading a team of 5 engineers, setting technical direction for AI-assisted delivery: AI-driven code review, prompt-engineered automation and LLM-based tooling. Own technical evaluation of AI-generated code and automation output before production rollout. Mentor engineers on responsible use of AI tooling in Java/Spring Boot and DevOps workflows while maintaining sprint delivery and code-quality standards.',
      achievements: [
        'Lead a team of 5 engineers building AI-assisted engineering workflows',
        'Own technical evaluation of AI-generated code and automation output before production rollout',
        'Mentor engineers on responsible use of AI tooling in Java/Spring Boot and DevOps workflows',
        'Holding sprint delivery and code-quality standards while team adopts AI-assisted review',
      ],
      tech: ['Java', 'Spring Boot', 'Python', 'LLM', 'AI', 'Kubernetes', 'AWS', 'GitHub Actions'],
      type: 'full-time',
    },
    {
      role: 'Senior Software Engineer',
      company: 'Healthcare Technology Company',
      period: 'Feb 2025 — Aug 2026',
      location: 'Gurgaon, India',
      description: 'Built an AI-powered security remediation tool that won internal Hackathon 2025, cutting remediation time from 3 days to 1. Led 6 engineers on infrastructure migration and DevOps projects, achieving 100% sprint delivery through design reviews and pair programming.',
      achievements: [
        'Built AI-powered security remediation tool (Hackathon 2025 Winner) cutting remediation from 3 days to 1, adopted by 50+ engineers',
        'Led 6 engineers on infrastructure migration and DevOps projects with 100% sprint delivery',
        'Migrated 100+ CI/CD pipelines from Jenkins to GitHub Actions, raising deployment speed 30% and lowering failure rate 25%',
        'Migrated 20+ legacy services to cloud-native microservices (Spring Boot, Kafka, AWS), reducing system downtime by 40%',
        'Upgraded Apache Airflow from v2.x to v3.x across 200+ DAGs with zero data-pipeline downtime',
        'Moved 150+ repositories to central JFrog Artifactory with centralized auth, automated image deployments and security patching for 50+ engineers',
        'Managed Docker and Kubernetes deployments with SSO, load balancing and blue-green staging strategies',
      ],
      tech: ['Java', 'Spring Boot', 'Kafka', 'AWS', 'Kubernetes', 'Docker', 'GitHub Actions', 'Jenkins', 'JFrog Artifactory', 'Apache Airflow', 'LLM'],
      type: 'full-time',
    },
    {
      role: 'Software Engineer',
      company: 'Healthcare Technology Company',
      period: 'Oct 2021 — Feb 2025',
      location: 'Gurgaon, India',
      description: 'Developed backend APIs (Spring Boot, Kafka, AWS Lambda) supporting 10M+ daily healthcare transactions at 99.9% uptime across 10+ modules. Managed Kafka consumers processing 25M+ transactions/day and improved claims report generation by 50% through SQL query and index optimization.',
      achievements: [
        'Developed backend APIs (Spring Boot, Kafka, AWS Lambda) supporting 10M+ daily healthcare transactions at 99.9% uptime across 10+ modules',
        'Managed Kafka consumers processing 25M+ transactions/day',
        'Improved claims report generation by 50% through SQL query and index optimization',
        'Integrated SonarQube static analysis into Jenkins pipelines and led code reviews across 10+ modules, cutting code quality issues by 40% and supporting compliance',
      ],
      tech: ['Java', 'Spring Boot', 'Kafka', 'AWS Lambda', 'AWS', 'SQL', 'SonarQube', 'Jenkins', 'PostgreSQL'],
      type: 'full-time',
    },
    {
      role: 'AI Evaluator (Freelance)',
      company: 'Alignerr, Outlier AI, Micro1, Mercor',
      period: '2024 — Present',
      location: 'Remote',
      description: 'Rate LLM-generated code and text for correctness, reasoning quality and instruction adherence across frontier AI platforms. Apply prompt engineering and structured annotation to support fine-tuning and RLHF pipelines for coding and technical-reasoning tasks. Assess AI-generated code for correctness, security and best practices using production Java/Python experience.',
      achievements: [
        'Rate LLM-generated code and text for correctness, reasoning quality and instruction adherence across frontier AI platforms',
        'Apply prompt engineering and structured annotation to support fine-tuning and RLHF pipelines for coding and technical-reasoning tasks',
        'Assess AI-generated code for correctness, security and best practices using production Java/Python experience',
      ],
      tech: ['LLM Evaluation', 'Prompt Engineering', 'RLHF', 'Technical Annotation', 'Java', 'Python', 'AI Security'],
      type: 'contract',
    },
  ],

  // Projects Section
  projects: {
    filterCategories: ['All', 'AI Engineering', 'Platform Engineering', 'Full Stack', 'Frontend Engineering', 'Backend Architecture'],
    items: [
      {
        title: 'Dependabot Security Auto-Fixer',
        description: 'Hackathon 2025 Winner. Built a scheduled GitHub Actions workflow that reads pom.xml, detects Dependabot CVEs and applies fixes using an LLM with a curated knowledge base of common CVE resolutions. Designed the LLM output evaluation step, validating fixes for correctness and safety before deployment; cut remediation from 3 days to under 1 with no manual intervention after setup. Adopted by 50+ engineers.',
        tech: ['GitHub Actions', 'LLM', 'Java', 'Maven', 'Security'],
        category: 'AI Engineering',
        github: 'https://github.com/mgupt1802/mcp-server-boilerplate',
        demo: null,
        featured: true,
        highlights: ['Hackathon Winner', 'LLM-based Fixes', 'Auto-Evaluation', '50+ Engineers'],
      },
      {
        title: 'Qlasses.com - E-Learning Platform',
        description: 'Live e-learning platform with affiliate marketing and role-based dashboards. Redis-cached APIs gave 90% faster responses, supporting 5,000+ concurrent users on AWS. Built with Node.js, MongoDB, React.js, Redis, and AWS.',
        tech: ['Node.js', 'MongoDB', 'React.js', 'Redis', 'AWS'],
        category: 'Full Stack',
        github: 'https://github.com/mgupt1802/local-mcp-sqlite',
        demo: null,
        featured: true,
        highlights: ['5K+ Concurrent Users', '90% Faster APIs', 'Affiliate Marketing', 'Role-based Dashboards'],
      },
      {
        title: 'MCP Server Boilerplate',
        description: 'Production-ready Model Context Protocol server with Spring Boot 3.3, WebFlux, Kubernetes-native deployment, full observability stack (Prometheus, Grafana, Jaeger), GitOps with ArgoCD, and multi-arch Docker builds.',
        tech: ['Java 21', 'Spring Boot 3.3', 'Kubernetes', 'Docker', 'Prometheus', 'Grafana', 'ArgoCD', 'Gradle'],
        category: 'Platform Engineering',
        github: 'https://github.com/mgupt1802/mcp-server-boilerplate',
        demo: null,
        featured: true,
        highlights: ['MCP 1.0 Spec', 'WebSocket + SSE', 'K8s Operator Ready', 'SBOM Generation'],
      },
      {
        title: 'Local MCP SQLite Server',
        description: 'Deno-based MCP server with stdio transport for Claude Desktop. Full CRUD for notes, key-value store, and file operations. Type-safe with Zod schemas, comprehensive test suite, and GitHub Actions CI.',
        tech: ['Deno', 'TypeScript', 'SQLite', 'MCP SDK', 'Zod', 'GitHub Actions'],
        category: 'AI Engineering',
        github: 'https://github.com/mgupt1802/local-mcp-sqlite',
        demo: null,
        featured: true,
        highlights: ['stdio Transport', 'File Operations', 'Key-Value Store', 'Schema Validation'],
      },
      {
        title: 'Portfolio Website',
        description: 'Stunning Next.js 14 portfolio with App Router, Tailwind CSS, Framer Motion animations, Three.js background effects, glassmorphism UI, and optimized for freelancing lead generation. Fully configurable via config file.',
        tech: ['Next.js 14', 'React 18', 'Tailwind CSS', 'Framer Motion', 'Three.js', 'TypeScript'],
        category: 'Frontend Engineering',
        github: 'https://github.com/mgupt1802/portfolio',
        demo: 'https://portfolio-gamma.vercel.app',
        featured: false,
        highlights: ['App Router', '3D Background', 'Glassmorphism', 'Scroll Animations', 'Configurable'],
      },
      {
        title: 'Healthcare Transaction Processing APIs',
        description: 'Backend APIs (Spring Boot, Kafka, AWS Lambda) supporting 10M+ daily healthcare transactions at 99.9% uptime across 10+ modules. Managed Kafka consumers processing 25M+ transactions/day; improved claims report generation by 50% through SQL query and index optimization.',
        tech: ['Java', 'Spring Boot', 'Kafka', 'AWS Lambda', 'SQL', 'PostgreSQL'],
        category: 'Backend Architecture',
        github: 'https://github.com/mgupt1802/mcp-server-boilerplate',
        demo: null,
        featured: false,
        highlights: ['10M+ Daily Transactions', '99.9% Uptime', '50% Faster Reports', '25M+ Kafka Msgs/Day'],
      },
    ],
  },

  // Contact Section
  contact: {
    headline: 'Start Your Next Project',
    subtext: 'Have a challenging project in mind? I\'d love to hear about it. Whether it\'s a platform migration, AI integration, or building something from scratch — let\'s discuss how I can help.',
    contactInfo: [
      { icon: '📧', label: 'Email', value: 'mgupt1802@gmail.com', href: 'mailto:mgupt1802@gmail.com', description: 'Best for project inquiries' },
      { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/guptamohit004', href: 'https://linkedin.com/in/guptamohit004', description: 'Professional network' },
      { icon: '🐙', label: 'GitHub', value: 'github.com/mgupt1802', href: 'https://github.com/mgupt1802', description: 'Open source & code' },
      { icon: '🌐', label: 'Portfolio', value: 'portfolio-gamma.vercel.app', href: 'https://portfolio-gamma.vercel.app', description: 'Live portfolio website' },
    ],
    whatYouGet: [
      { icon: '🚀', title: 'Production-Ready Code', desc: 'Clean, tested, documented' },
      { icon: '🏗️', title: 'Architecture First', desc: 'Scalable, maintainable design' },
      { icon: '⚡', title: 'Fast Delivery', desc: 'Automated CI/CD, zero-downtime' },
      { icon: '🤝', title: 'Transparent Process', desc: 'Weekly updates, clear comms' },
      { icon: '🔒', title: 'Security Focused', desc: 'Threat modeling, best practices' },
      { icon: '📚', title: 'Knowledge Transfer', desc: 'Docs, runbooks, training' },
    ],
    formFields: {
      projectTypes: [
        { value: 'platform-engineering', label: 'Platform Engineering / K8s' },
        { value: 'ai-engineering', label: 'AI / LLM Engineering' },
        { value: 'backend', label: 'Backend / Microservices' },
        { value: 'devops', label: 'DevOps / CI/CD / GitOps' },
        { value: 'architecture', label: 'System Architecture Review' },
        { value: 'other', label: 'Other' },
      ],
      budgetRanges: [
        { value: '10k-25k', label: '$10K - $25K' },
        { value: '25k-50k', label: '$25K - $50K' },
        { value: '50k-100k', label: '$50K - $100K' },
        { value: '100k+', label: '$100K+' },
        { value: 'hourly', label: 'Hourly / Retainer' },
      ],
      timelines: [
        { value: 'asap', label: 'ASAP' },
        { value: '1-2weeks', label: '1-2 weeks' },
        { value: '1month', label: '1 month' },
        { value: '2-3months', label: '2-3 months' },
        { value: '3months+', label: '3+ months' },
        { value: 'ongoing', label: 'Ongoing / Retainer' },
      ],
    },
  },

  // Footer
  footer: {
    copyright: '© 2026 Mohit Gupta. Built with Next.js, Tailwind CSS & Framer Motion.',
    socialLinks: [
      { label: 'GitHub', href: 'https://github.com/mgupt1802', icon: 'github' },
      { label: 'LinkedIn', href: 'https://linkedin.com/in/guptamohit004', icon: 'linkedin' },
      { label: 'Email', href: 'mailto:mgupt1802@gmail.com', icon: 'mail' },
    ],
  },

  // Theme Configuration
  theme: {
    primaryColor: 'primary', // maps to Tailwind config
    accentColor: 'accent',
    darkMode: true,
    animations: true,
  },
};

export default config;