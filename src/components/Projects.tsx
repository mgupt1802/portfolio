'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { config } from '@/lib/config'

const projects = config.projects.items

// Sort: featured first, then projects with demo links, then by category
const sortedProjects = [...projects].sort((a, b) => {
  // Featured first
  if (a.featured && !b.featured) return -1
  if (!a.featured && b.featured) return 1
  // Demo links second
  if (a.demo && !b.demo) return -1
  if (!a.demo && b.demo) return 1
  return 0
})

export function Projects() {
  const { projects: projectsConfig } = config
  const [activeFilter, setActiveFilter] = useState('All')

  // Filter projects based on active filter
  const filteredProjects = activeFilter === 'All'
    ? sortedProjects
    : sortedProjects.filter(p => p.category === activeFilter)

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
          {projectsConfig.filterCategories.map((filter, index) => (
            <motion.button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium transition-all',
                'bg-zinc-900/50 backdrop-blur-xl border border-white/10',
                'hover:border-primary-500/50 hover:text-white hover:bg-primary-500/10',
                activeFilter === filter
                  ? 'bg-primary-500/20 border-primary-500/30 text-primary-400'
                  : ''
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
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
        {filteredProjects.length === 0 && (
          <div className="col-span-full text-center py-12 text-zinc-500">
            No projects found in this category
          </div>
        )}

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

      {/* Links */}
      <div className="flex flex-wrap gap-3">
        <motion.a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-zinc-300 bg-zinc-800/50 rounded-xl border border-white/10 hover:border-primary-500/50 hover:text-white hover:bg-primary-500/10 transition-all duration-300 group"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.373 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.4 3-.405 1.02.005 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.605-.015 2.896-.015 3.286 0 .318.21.69.825.57C20.565 21.797 24 17.297 24 12c0-6.627-5.373-12-12-12z" />
          </svg>
          View Code
        </motion.a>

        {project.demo && (
          <motion.a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-zinc-950 bg-gradient-to-r from-primary-400 to-accent-500 rounded-xl shadow-lg shadow-primary-400/30 hover:shadow-xl hover:shadow-primary-400/50 transition-all duration-300"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            Live Demo
          </motion.a>
        )}
      </div>

      {/* Glow Effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </motion.article>
  )
}