'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const experiences = [
  {
    role: 'Senior Software Engineer Lead',
    company: 'Tech Company',
    period: '2022 — Present',
    location: 'Bangalore, India',
    description: 'Leading cloud-native platform engineering for high-scale fintech systems. Architected and operate Kubernetes platforms serving millions of daily transactions with 99.99% uptime.',
    achievements: [
      'Designed multi-cluster Kubernetes platform (EKS/GKE) with GitOps (ArgoCD/Flux) reducing deployment time from 2hrs to 15mins',
      'Built event-driven microservices framework with Kafka, Outbox pattern, and Saga orchestration handling 50K+ events/sec',
      'Implemented comprehensive observability stack (Prometheus, Grafana, Jaeger, OpenTelemetry) cutting MTTR by 60%',
      'Led migration from monolith to microservices, decomposing 12 bounded contexts with zero-downtime strategy',
      'Established Platform Engineering team practices: IDP with Backstage, self-service templates, golden paths',
      'Mentored 8 engineers, conducted 200+ code reviews, improved test coverage from 45% to 85%',
    ],
    tech: ['Kubernetes', 'Java/Spring Boot', 'Kafka', 'ArgoCD', 'Prometheus', 'Terraform', 'Go', 'Python'],
    type: 'full-time',
  },
  {
    role: 'Staff Software Engineer (Contract)',
    company: 'AI Startup',
    period: '2024 — Present (Part-time)',
    location: 'Remote',
    description: 'Building production-grade AI agent infrastructure. Designed MCP server ecosystem, RAG pipelines, and evaluation frameworks for LLM applications.',
    achievements: [
      'Built MCP (Model Context Protocol) server boilerplate with Spring Boot 3.3, WebSocket/SSE transport, K8s-native',
      'Developed multi-agent orchestration platform with LangGraph, human-in-the-loop workflows, and evaluation harness',
      'Created RAG pipeline with pgvector, hybrid search, and re-ranking achieving 92% retrieval accuracy',
      'Implemented local LLM inference optimization with vLLM/Ollama reducing costs by 80% vs API providers',
      'Open-sourced Local MCP SQLite server (Deno) for Claude Desktop integration with 500+ GitHub stars',
    ],
    tech: ['Python', 'LangGraph', 'MCP', 'Spring Boot', 'PostgreSQL/pgvector', 'vLLM', 'Deno', 'TypeScript'],
    type: 'contract',
  },
  {
    role: 'Senior Software Engineer',
    company: 'E-commerce Platform',
    period: '2020 — 2022',
    location: 'Gurgaon, India',
    description: 'Core platform engineering for high-traffic e-commerce systems. Built scalable order management, inventory, and payment processing services.',
    achievements: [
      'Architected order management system handling 100K+ orders/day with event sourcing and CQRS',
      'Designed payment gateway integration framework supporting 15+ providers with circuit breaker patterns',
      'Implemented distributed tracing with OpenTelemetry across 25+ services reducing debugging time by 70%',
      'Built CI/CD pipelines with GitHub Actions, Helm, and ArgoCD enabling 50+ deployments/day',
      'Optimized PostgreSQL queries and introduced read replicas cutting P99 latency from 800ms to 120ms',
      'Led Kafka migration from self-managed to Confluent Cloud saving 40% operational overhead',
    ],
    tech: ['Java/Spring Boot', 'Kafka', 'PostgreSQL', 'Kubernetes', 'OpenTelemetry', 'GitHub Actions', 'Helm'],
    type: 'full-time',
  },
  {
    role: 'Software Engineer',
    company: 'FinTech Company',
    period: '2018 — 2020',
    location: 'Pune, India',
    description: 'Backend development for digital banking platform. Built core banking services, transaction processing, and regulatory reporting systems.',
    achievements: [
      'Developed core transaction processing engine handling 1M+ transactions/day with ACID guarantees',
      'Built regulatory reporting automation (RBI, NPCI) reducing manual effort by 90%',
      'Implemented Spring Security OAuth2 authorization server with multi-tenant support',
      'Designed database migration strategy (Flyway/Liquibase) for zero-downtime schema evolution',
      'Introduced contract testing (Pact) between services preventing 50+ integration issues in production',
      'Automated infrastructure provisioning with Terraform and Ansible reducing env setup from days to hours',
    ],
    tech: ['Java/Spring Boot', 'PostgreSQL', 'OAuth2', 'Terraform', 'Ansible', 'Pact', 'Kafka'],
    type: 'full-time',
  },
]

export function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-28 lg:py-32 overflow-hidden">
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
            Journey
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Experience <span className="bg-gradient-to-r from-primary-400 to-accent-500 bg-clip-text text-transparent"> That Shapes Expertise </span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-zinc-400 leading-relaxed">
            5+ years building and operating systems at scale. From fintech cores to AI agent platforms —
            each role deepened my expertise in distributed systems, cloud-native architecture, and engineering excellence.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <motion.div
            className="absolute left-4 md:left-[calc(50%-1px)] top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-400 via-accent-500 to-primary-400"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
            style={{ transformOrigin: 'top' }}
          />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <ExperienceCard key={exp.role} experience={exp} index={index} />
            ))}
          </div>
        </div>

        {/* Availability Banner */}
        <motion.div
          className="mt-16 relative p-8 rounded-2xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-500/20 overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-500/5 via-transparent to-accent-500/5" />
          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Open for Freelance & Contract Work</h3>
              <p className="text-zinc-300 max-w-2xl">
                Available for short-term contracts, architecture reviews, platform engineering engagements,
                and AI/ML infrastructure projects. Let's build something exceptional together.
              </p>
            </div>
            <motion.a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 text-base font-semibold text-zinc-950 bg-gradient-to-r from-primary-400 to-accent-500 rounded-xl shadow-lg shadow-primary-400/30 hover:shadow-xl hover:shadow-primary-400/50 transition-all duration-300 self-start"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Start a Conversation
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function ExperienceCard({ experience, index }: { experience: typeof experiences[0]; index: number }) {
  const isEven = index % 2 === 0

  return (
    <motion.div
      className={cn(
        'relative md:w-1/2',
        isEven ? 'md:pl-12 md:pr-4' : 'md:pl-4 md:pr-12 md:ml-auto'
      )}
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
    >
      {/* Timeline Dot */}
      <motion.div
        className={cn(
          'absolute top-2 w-4 h-4 rounded-full border-4 border-zinc-900 z-10',
          'bg-gradient-to-br from-primary-400 to-accent-500',
          isEven ? 'md:right-[calc(50%-14px)]' : 'md:left-[calc(50%-14px)]'
        )}
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
      />

      {/* Card */}
      <div className={cn(
        'bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6',
        'hover:border-primary-500/30 hover:bg-white/5',
        'transition-all duration-300',
        isEven ? 'md:pr-4' : 'md:pl-4'
      )}
      >
        {/* Header */}
        <div className="flex flex-wrap items-start gap-3 mb-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold text-white">{experience.role}</h3>
            <p className="text-primary-400 font-medium">{experience.company}</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-zinc-400 whitespace-nowrap">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>{experience.period}</span>
          </div>
        </div>

        {/* Location & Type */}
        <div className="flex flex-wrap items-center gap-4 mb-4 text-sm">
          <span className="flex items-center gap-1 text-zinc-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {experience.location}
          </span>
          <span className={cn(
            'px-2 py-0.5 rounded-full text-xs font-medium',
            experience.type === 'contract'
              ? 'bg-accent-500/20 text-accent-400 border border-accent-500/30'
              : 'bg-primary-500/20 text-primary-400 border border-primary-500/30'
          )}>
            {experience.type === 'contract' ? 'Contract' : 'Full-time'}
          </span>
        </div>

        {/* Description */}
        <p className="text-zinc-300 leading-relaxed mb-4">{experience.description}</p>

        {/* Achievements */}
        <div className="space-y-2 mb-4">
          {experience.achievements.map((achievement, i) => (
            <motion.div
              key={i}
              className="flex items-start gap-3 text-sm text-zinc-300 leading-relaxed"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.1 + i * 0.05 }}
            >
              <svg className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>{achievement}</span>
            </motion.div>
          ))}
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
          {experience.tech.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs text-zinc-400 bg-zinc-800/50 rounded border border-white/5"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}