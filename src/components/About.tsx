'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export function About() {
  const skills = [
    { name: 'Java / Spring Boot', level: 95, category: 'Backend' },
    { name: 'Kubernetes / Docker', level: 90, category: 'DevOps' },
    { name: 'CI/CD (GitHub Actions)', level: 90, category: 'DevOps' },
    { name: 'Go / Python', level: 85, category: 'Backend' },
    { name: 'TypeScript / React', level: 80, category: 'Frontend' },
    { name: 'AI / LLM Engineering', level: 85, category: 'AI' },
    { name: 'PostgreSQL / Redis', level: 85, category: 'Database' },
    { name: 'Observability (Prometheus/Grafana)', level: 80, category: 'DevOps' },
    { name: 'System Design / Architecture', level: 90, category: 'Architecture' },
    { name: 'MCP / Agent Protocols', level: 80, category: 'AI' },
  ]

  return (
    <section id="about" className="relative py-20 sm:py-28 lg:py-32 overflow-hidden">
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
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Building <span className="bg-gradient-to-r from-primary-400 to-accent-500 bg-clip-text text-transparent"> Production-Ready Systems </span> at Scale
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-zinc-400 leading-relaxed">
            Senior Software Engineer with 5+ years of experience architecting cloud-native platforms,
            automating infrastructure, and delivering high-impact solutions across fintech, e-commerce, and AI domains.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Narrative */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">What I Do</h3>
              <div className="space-y-4 text-zinc-300 leading-relaxed">
                <p>
                  I specialize in designing and operating <strong className="text-white">cloud-native systems</strong> that handle millions of requests with 99.99% uptime.
                  My expertise spans the full stack — from Kubernetes cluster architecture and GitOps workflows to
                  event-driven microservices and AI/ML pipeline orchestration.
                </p>
                <p>
                  Recently, I've been deep in <strong className="text-primary-400">AI/LLM engineering</strong> — building MCP servers,
                  agent frameworks, and RAG pipelines that bring production-grade reliability to generative AI applications.
                </p>
                <p>
                  I believe in <strong className="text-accent-500">automation first</strong>: if a process runs twice, it deserves a pipeline.
                  My CI/CD setups reduce deployment time from hours to minutes, and my infrastructure-as-code
                  makes environments reproducible and auditable.
                </p>
              </div>
            </div>

            {/* Highlights */}
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: '☁️', title: 'Cloud Native', desc: 'K8s, Helm, Kustomize, Operators' },
                { icon: '🔄', title: 'GitOps & CI/CD', desc: 'ArgoCD, Flux, GitHub Actions' },
                { icon: '🤖', title: 'AI Engineering', desc: 'MCP, RAG, Agents, Fine-tuning' },
                { icon: '📊', title: 'Observability', desc: 'Prometheus, Grafana, Jaeger, ELK' },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  className="p-5 bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-xl hover:border-primary-500/30 hover:bg-white/5 transition-all duration-300"
                  whileHover={{ y: -4 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                >
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <h4 className="font-semibold text-white mb-1">{item.title}</h4>
                  <p className="text-sm text-zinc-400">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Skills Visualization */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-8 sticky top-24">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary-400" />
                Technical Proficiency
              </h3>

              <div className="space-y-6">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    className="group"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 + index * 0.05 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-white">{skill.name}</span>
                        <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-zinc-800 text-zinc-400">
                          {skill.category}
                        </span>
                      </div>
                      <span className="text-sm font-mono text-primary-400">{skill.level}%</span>
                    </div>
                    <div className="relative h-2 bg-zinc-800 rounded-full overflow-hidden">
                      <motion.div
                        className="absolute top-0 left-0 h-full rounded-full bg-gradient-to-r from-primary-400 to-accent-500"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.3 + index * 0.05, type: 'spring', stiffness: 100 }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-primary-400/30 to-accent-500/30" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Floating Code Snippet */}
            <motion.div
              className="absolute -bottom-8 -right-8 md:-bottom-12 md:-right-12 hidden lg:block"
              animate={{ y: [0, -15, 0], rotate: [0, 1, -1, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="bg-zinc-950/95 backdrop-blur-xl border border-white/10 rounded-xl p-4 font-mono text-xs text-zinc-300 shadow-2xl min-w-[300px]">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <pre className="leading-relaxed">
{`@Configuration
@EnableKubernetes
public class ClusterConfig {

  @Bean
  public KubernetesClient client() {
    return KubernetesClientBuilder
      .build()
      .withNamespace("production")
      .withAutoScaling(true)
      .build();
  }

  @EventListener
  public void onScale(ScaleEvent e) {
    metrics.increment("k8s.scale.events");
  }
}`}
                </pre>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}