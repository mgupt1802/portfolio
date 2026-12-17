'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const projects = [
  {
    title: 'MCP Server Boilerplate',
    description: 'Production-ready Model Context Protocol server with Spring Boot 3.3, WebFlux, Kubernetes-native deployment, full observability stack (Prometheus, Grafana, Jaeger), GitOps with ArgoCD, and multi-arch Docker builds.',
    tech: ['Java 21', 'Spring Boot 3.3', 'Kubernetes', 'Docker', 'Prometheus', 'Grafana', 'ArgoCD', 'Gradle'],
    category: 'Platform Engineering',
    github: 'https://github.com/mgupt1802/mcp-server-boilerplate',
    featured: true,
    highlights: ['MCP 1.0 Spec Compliant', 'WebSocket + SSE Transport', 'K8s Operator Ready', 'SBOM Generation'],
  },
  {
    title: 'Local MCP SQLite Server',
    description: 'Deno-based MCP server with stdio transport for Claude Desktop. Full CRUD for notes, key-value store, and file operations. Type-safe with Zod schemas, comprehensive test suite, and GitHub Actions CI.',
    tech: ['Deno', 'TypeScript', 'SQLite', 'MCP SDK', 'Zod', 'GitHub Actions'],
    category: 'AI Engineering',
    github: 'https://github.com/mgupt1802/local-mcp-sqlite',
    featured: true,
    highlights: ['stdio Transport', 'File Operations', 'Key-Value Store', 'Schema Validation'],
  },
  {
    title: 'Portfolio Website',
    description: 'Stunning Next.js 14 portfolio with App Router, Tailwind CSS, Framer Motion animations, Three.js background effects, glassmorphism UI, and optimized for freelancing lead generation.',
    tech: ['Next.js 14', 'React 18', 'Tailwind CSS', 'Framer Motion', 'Three.js', 'TypeScript'],
    category: 'Frontend Engineering',
    github: 'https://github.com/mgupt1802/portfolio',
    featured: true,
    highlights: ['App Router', '3D Background', 'Glassmorphism', 'Scroll Animations'],
  },
  {
    title: 'Kubernetes GitOps Platform',
    description: 'Multi-cluster GitOps platform with ArgoCD, SealedSecrets, Policy-as-Code (OPA/Gatekeeper), automated dependency updates (Renovate), and progressive delivery with Flagger.',
    tech: ['Kubernetes', 'ArgoCD', 'Helm', 'OPA', 'Gatekeeper', 'Flagger', 'Renovate'],
    category: 'Platform Engineering',
    github: 'https://github.com/mgupt1802/k8s-gitops-platform',
    featured: false,
    highlights: ['Multi-Cluster', 'Policy-as-Code', 'Progressive Delivery', 'Auto-Dependencies'],
  },
  {
    title: 'Event-Driven Microservices Framework',
    description: 'Spring Boot 3 + Kafka framework with outbox pattern, saga orchestration, CQRS projections, contract testing (Pact), and OpenTelemetry distributed tracing.',
    tech: ['Java 21', 'Spring Boot', 'Kafka', 'Outbox Pattern', 'Saga', 'Pact', 'OpenTelemetry'],
    category: 'Backend Architecture',
    github: 'https://github.com/mgupt1802/event-driven-framework',
    featured: false,
    highlights: ['Outbox Pattern', 'Saga Orchestration', 'CQRS', 'Contract Testing'],
  },
  {
    title: 'AI Agent Orchestration Platform',
    description: 'Multi-agent system with LangGraph, MCP tool integration, RAG pipeline with pgvector, evaluation harness, and human-in-the-loop workflows for production AI applications.',
    tech: ['Python', 'LangGraph', 'MCP', 'pgvector', 'FastAPI', 'PostgreSQL', 'LangSmith'],
    category: 'AI Engineering',
    github: 'https://github.com/mgupt1802/agent-orchestration',
    featured: false,
    highlights: ['Multi-Agent', 'MCP Tools', 'RAG Pipeline', 'Evaluation Harness'],
  },
  {
    title: 'Distributed Tracing Library',
    description: 'OpenTelemetry-based tracing library with automatic instrumentation for Spring Boot, Kafka, gRPC, and HTTP clients. Custom span processors, baggage propagation, and exemplars support.',
    tech: ['Java', 'OpenTelemetry', 'Spring Boot', 'Kafka', 'gRPC', 'Prometheus'],
    category: 'Observability',
    github: 'https://github.com/mgupt1802/otel-tracing-lib',
    featured: false,
    highlights: ['Auto-Instrumentation', 'Custom Processors', 'Exemplars', 'Baggage'],
  },
  {
    title: 'CLI Tool for Kubernetes Debugging',
    description: 'Interactive kubectl plugin with fuzzy search, resource visualization, log streaming, port-forward manager, and context/namespace switcher. Built with Go and Bubble Tea.',
    tech: ['Go', 'Bubble Tea', 'Kubernetes Client', 'Cobra', 'Viper'],
    category: 'Developer Tools',
    github: 'https://github.com/mgupt1802/kdebug',
    featured: false,
    highlights: ['Fuzzy Search', 'Log Streaming', 'Port-Forward UI', 'Context Switcher'],
  },
]

export function Projects() {
  return (
    <section id="projects" className="relative py-20 sm:py-28 lg:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-500/10 text-primary-400 text-sm font-medium mb-4">
            Featured Work
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Projects <span className="bg-gradient-to-r from-primary-400 to-accent-500 bg-clip-text text-transparent"> That Solve Real Problems </span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-zinc-400 leading-relaxed">
            A selection of production-grade systems I've architected and built. Each project demonstrates
            deep technical expertise and practical problem-solving at scale.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {['All', 'Platform Engineering', 'AI Engineering', 'Backend Architecture', 'Frontend Engineering', 'Observability', 'Developer Tools'].map((filter, index) => (
            <motion.button
              key={filter}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium transition-all',
                'bg-zinc-900/50 backdrop-blur-xl border border-white/10',
                'hover:border-primary-500/50 hover:text-white hover:bg-primary-500/10',
                filter === 'All' && 'bg-primary-500/20 border-primary-500/30 text-primary-400'
              )}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
            >
              {filter}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        {/* View More */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <motion.a
            href="https://github.com/mgupt1802?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 text-base font-medium text-zinc-300 bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-xl hover:border-primary-500/50 hover:text-white hover:bg-primary-500/10 transition-all duration-300"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            View All Repositories
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.373 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.4 3-.405 1.02.005 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.605-.015 2.896-.015 3.286 0 .318.21.69.825.57C20.565 21.797 24 17.297 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  return (
    <motion.article
      className={cn(
        'relative group bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6',
        'hover:border-primary-500/30 hover:bg-white/5',
        'transition-all duration-300',
        project.featured && 'border-primary-500/20 shadow-lg shadow-primary-500/10'
      )}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{ cursor: 'default' }}
    >
      {/* Featured Badge */}
      {project.featured && (
        <motion.div
          className="absolute -top-3 -right-3 px-2 py-1 text-xs font-bold text-white bg-gradient-to-r from-primary-400 to-accent-500 rounded-full"
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
        >
          Featured
        </motion.div>
      )}

      {/* Category */}
      <span className="inline-block px-3 py-1 text-xs font-medium text-primary-400 bg-primary-500/10 rounded-full mb-4">
        {project.category}
      </span>

      {/* Title & Description */}
      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary-400 transition-colors">
        {project.title}
      </h3>
      <p className="text-zinc-400 leading-relaxed mb-4 text-sm">{project.description}</p>

      {/* Highlights */}
      <div className="flex flex-wrap gap-2 mb-4">
        {project.highlights.map((highlight) => (
          <span
            key={highlight}
            className="px-2 py-1 text-xs text-zinc-300 bg-zinc-800/50 rounded border border-white/5"
          >
            {highlight}
          </span>
        ))}
      </div>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.slice(0, 5).map((tech) => (
          <span
            key={tech}
            className="px-2 py-1 text-xs text-zinc-400 bg-zinc-800/50 rounded border border-white/5"
          >
            {tech}
          </span>
        ))}
        {project.tech.length > 5 && (
          <span className="px-2 py-1 text-xs text-zinc-500 bg-zinc-800/50 rounded border border-white/5">
            +{project.tech.length - 5} more
          </span>
        )}
      </div>

      {/* GitHub Link */}
      <motion.a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 w-full justify-center px-4 py-2.5 text-sm font-medium text-zinc-300 bg-zinc-800/50 rounded-xl border border-white/10 hover:border-primary-500/50 hover:text-white hover:bg-primary-500/10 transition-all duration-300 group"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0C5.373 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.4 3-.405 1.02.005 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.605-.015 2.896-.015 3.286 0 .318.21.69.825.57C20.565 21.797 24 17.297 24 12c0-6.627-5.373-12-12-12z" />
        </svg>
        View Code
      </motion.a>

      {/* Glow Effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </motion.article>
  )
}