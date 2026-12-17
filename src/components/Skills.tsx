'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const skillCategories = [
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

          {/* Currently Exploring */}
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
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl bg-gradient-to-br from-purple-500 to-pink-500">
                🚀
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Currently Exploring</h3>
                <p className="text-sm text-zinc-400">Always growing</p>
              </div>
            </div>

            <div className="space-y-3">
              {[
                'MCP Server Ecosystem',
                'Local LLMs (Ollama/vLLM)',
                'Rust for Systems Programming',
                'Platform Engineering / IDP',
                'GitOps with Flux v2',
                'OpenTelemetry / OTel',
                'eBPF / Cilium',
                'WebAssembly (WASM) in K8s',
              ].map((tech, index) => (
                <motion.div
                  key={tech}
                  className="flex items-start gap-3 p-3 bg-zinc-800/50 rounded-xl hover:bg-zinc-800 transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
                >
                  <svg className="w-5 h-5 text-primary-400 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-zinc-300">{tech}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}