'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const skillCategories = [
  {
    category: 'Backend & APIs',
    icon: '⚙️',
    color: 'from-blue-500 to-cyan-500',
    skills: [
      { name: 'Java 21 / Spring Boot 3.3', proficiency: 95 },
      { name: 'Spring WebFlux / Reactive', proficiency: 90 },
      { name: 'Go / Python', proficiency: 85 },
      { name: 'GraphQL / REST / gRPC', proficiency: 88 },
      { name: 'Spring Security / OAuth2', proficiency: 90 },
      { name: 'Spring Cloud / Config', proficiency: 85 },
    ],
  },
  {
    category: 'Cloud & DevOps',
    icon: '☁️',
    color: 'from-emerald-500 to-teal-500',
    skills: [
      { name: 'Kubernetes (EKS/GKE/AKS)', proficiency: 90 },
      { name: 'Docker / Podman / BuildKit', proficiency: 92 },
      { name: 'Helm / Kustomize / Operators', proficiency: 88 },
      { name: 'GitHub Actions / ArgoCD / Flux', proficiency: 90 },
      { name: 'Terraform / Crossplane', proficiency: 80 },
      { name: 'Prometheus / Grafana / Jaeger', proficiency: 85 },
    ],
  },
  {
    category: 'Data & Messaging',
    icon: '📊',
    color: 'from-amber-500 to-orange-500',
    skills: [
      { name: 'PostgreSQL / MySQL / CockroachDB', proficiency: 88 },
      { name: 'Redis / Valkey / Dragonfly', proficiency: 85 },
      { name: 'Apache Kafka / Redpanda', proficiency: 85 },
      { name: 'MongoDB / Elasticsearch', proficiency: 80 },
      { name: 'R2DBC / Reactive Streams', proficiency: 82 },
      { name: 'ClickHouse / TimescaleDB', proficiency: 75 },
    ],
  },
  {
    category: 'AI / LLM Engineering',
    icon: '🤖',
    color: 'from-purple-500 to-pink-500',
    skills: [
      { name: 'MCP (Model Context Protocol)', proficiency: 85 },
      { name: 'RAG / Vector Databases', proficiency: 85 },
      { name: 'Agent Frameworks (LangGraph)', proficiency: 80 },
      { name: 'Fine-tuning / LoRA / QLoRA', proficiency: 75 },
      { name: 'Prompt Engineering / Evals', proficiency: 88 },
      { name: 'OpenAI / Anthropic / Local LLMs', proficiency: 85 },
    ],
  },
  {
    category: 'Frontend & Modern Web',
    icon: '🎨',
    color: 'from-rose-500 to-fuchsia-500',
    skills: [
      { name: 'TypeScript / React 18 / Next.js 14', proficiency: 80 },
      { name: 'Tailwind CSS / Framer Motion', proficiency: 82 },
      { name: 'Three.js / React Three Fiber', proficiency: 70 },
      { name: 'tRPC / React Query / Zustand', proficiency: 78 },
      { name: 'Storybook / Chromatic / Testing', proficiency: 75 },
      { name: 'PWA / WebAssembly / WASM', proficiency: 65 },
    ],
  },
  {
    category: 'Architecture & Practices',
    icon: '🏗️',
    color: 'from-indigo-500 to-violet-500',
    skills: [
      { name: 'System Design / Microservices', proficiency: 90 },
      { name: 'Event-Driven / CQRS / Event Sourcing', proficiency: 85 },
      { name: 'Domain-Driven Design (DDD)', proficiency: 82 },
      { name: 'SOLID / Clean Architecture', proficiency: 90 },
      { name: 'TDD / BDD / Contract Testing', proficiency: 80 },
      { name: 'Security / Threat Modeling', proficiency: 82 },
    ],
  },
]

export function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-28 lg:py-32 overflow-hidden">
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
            Technical Stack
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Technologies & <span className="bg-gradient-to-r from-primary-400 to-accent-500 bg-clip-text text-transparent"> Tools I Master </span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-zinc-400 leading-relaxed">
            Deep expertise across the full cloud-native stack — from infrastructure to AI.
            I don't just use tools; I understand their internals and operate them at scale.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.category}
              className={cn(
                'relative bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6',
                'hover:border-primary-500/30 hover:bg-white/5',
                'transition-all duration-300',
                'group'
              )}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className={cn(
                    'w-12 h-12 rounded-xl flex items-center justify-center text-2xl',
                    'bg-gradient-to-br',
                    category.color
                  )}
                >
                  {category.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{category.category}</h3>
                  <p className="text-sm text-zinc-400">{category.skills.length} technologies</p>
                </div>
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    className="group"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.1 + catIndex * 0.1 + skillIndex * 0.03 }}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-medium text-zinc-200 group-hover:text-white transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-sm font-mono text-primary-400">{skill.proficiency}%</span>
                    </div>
                    <div className="relative h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                      <motion.div
                        className={cn(
                          'absolute top-0 left-0 h-full rounded-full',
                          'bg-gradient-to-r',
                          category.color
                        )}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.proficiency}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + catIndex * 0.1 + skillIndex * 0.03, type: 'spring', stiffness: 100 }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent" />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Glow Effect */}
              <div
                className={cn(
                  'absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none',
                  'bg-gradient-to-br',
                  category.color + '/10'
                )}
              />
            </motion.div>
          ))}

          {/* Certifications / Learning */}
          <motion.div
            className={cn(
              'relative bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6',
              'hover:border-accent-500/30 hover:bg-white/5',
              'transition-all duration-300'
            )}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl bg-gradient-to-br from-amber-500 to-orange-500">
                📜
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Certifications & Learning</h3>
                <p className="text-sm text-zinc-400">Always growing</p>
              </div>
            </div>

            <div className="space-y-3">
              {[
                'CKA - Certified Kubernetes Administrator',
                'CKAD - Certified Kubernetes App Developer',
                'AWS Solutions Architect Associate',
                'Spring Professional Certification',
                'Currently: AI Engineering Specialization (DeepLearning.AI)',
                'Currently: Advanced System Design (ByteByteGo)',
              ].map((cert, index) => (
                <motion.div
                  key={cert}
                  className="flex items-start gap-3 p-3 bg-zinc-800/50 rounded-xl hover:bg-zinc-800 transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
                >
                  <svg className="w-5 h-5 text-primary-400 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-zinc-300">{cert}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Tech Radar */}
        <motion.div
          className="mt-16 relative"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <h3 className="text-2xl font-bold text-white text-center mb-8">Currently Exploring</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'WebAssembly (WASM) in K8s',
              'eBPF / Cilium',
              'Local LLMs (Ollama/vLLM)',
              'MCP Server Ecosystem',
              'Rust for Systems Programming',
              'Platform Engineering / IDP',
              'GitOps with Flux v2',
              'OpenTelemetry / OTel',
            ].map((tech, index) => (
              <motion.span
                key={tech}
                className="px-4 py-2 rounded-full bg-zinc-900/50 backdrop-blur-xl border border-white/10 text-sm text-zinc-300 hover:border-primary-500/50 hover:text-white hover:bg-primary-500/10 transition-all duration-300 cursor-default"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.1 + index * 0.05, type: 'spring' }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}