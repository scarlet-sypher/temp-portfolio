import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github, MessageSquare, Bot, Bug, ArrowUpRight } from 'lucide-react'
import { SectionWrapper, SectionLabel, SectionTitle } from './SectionWrapper'

const projects = [
  {
    id: 1,
    name: 'WhisperTails',
    subtitle: 'Pet Adoption Platform',
    description:
      'A full-featured MERN stack pet adoption platform with a 5-stage adoption workflow, real-time chat and notifications, video coordination powered by Socket.IO, and role-based dashboards with live status tracking.',
    icon: MessageSquare,
    color: 'cyan',
    gradient: 'from-cyan-400/20 to-cyan-500/5',
    border: 'border-cyan-400/15',
    glow: 'rgba(34,211,238,0.08)',
    tags: ['React', 'Node.js', 'MongoDB', 'Socket.IO', 'Express'],
    features: ['5-Stage Adoption Workflow', 'Real-time Chat', 'Video Coordination', 'Role-based Dashboards'],
    github: 'https://github.com/scarlet-sypher',
    live: null,
  },
  {
    id: 2,
    name: 'HelpMeMake',
    subtitle: 'AI Mentorship Platform',
    description:
      'An AI-powered mentor matching and project collaboration system with multi-role authentication and real-time collaboration features. Automated mentor-matching reduced manual effort by 70%.',
    icon: Bot,
    color: 'violet',
    gradient: 'from-violet-400/20 to-violet-500/5',
    border: 'border-violet-400/15',
    glow: 'rgba(139,92,246,0.08)',
    tags: ['React', 'AI/ML', 'Node.js', 'MongoDB', 'JWT'],
    features: ['AI Mentor Matching', 'Multi-role Auth', 'Real-time Collaboration', '70% Efficiency Boost'],
    github: 'https://github.com/scarlet-sypher',
    live: null,
  },
  {
    id: 3,
    name: 'CryBug',
    subtitle: 'Bug Tracking System',
    description:
      'A role-based bug tracking platform for teams, featuring company, manager, and employee dashboards. Built with session-based authentication, real-time bug updates, and an animated Tailwind CSS UI.',
    icon: Bug,
    color: 'emerald',
    gradient: 'from-emerald-400/20 to-emerald-500/5',
    border: 'border-emerald-400/15',
    glow: 'rgba(52,211,153,0.08)',
    tags: ['React', 'Express', 'MongoDB', 'Tailwind', 'Sessions'],
    features: ['3-Level Role System', 'Session Auth', 'Real-time Updates', 'Animated UI'],
    github: 'https://github.com/scarlet-sypher',
    live: null,
  },
]

const colorMap = {
  cyan: {
    badge: 'bg-cyan-400/10 text-cyan-400 border-cyan-400/20',
    icon: 'text-cyan-400',
    heading: 'text-cyan-400',
    tag: 'text-cyan-400/70',
    btn: 'hover:text-cyan-400 hover:border-cyan-400/30',
  },
  violet: {
    badge: 'bg-violet-400/10 text-violet-400 border-violet-400/20',
    icon: 'text-violet-400',
    heading: 'text-violet-400',
    tag: 'text-violet-400/70',
    btn: 'hover:text-violet-400 hover:border-violet-400/30',
  },
  emerald: {
    badge: 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20',
    icon: 'text-emerald-400',
    heading: 'text-emerald-400',
    tag: 'text-emerald-400/70',
    btn: 'hover:text-emerald-400 hover:border-emerald-400/30',
  },
}

export default function Projects() {
  const [hovered, setHovered] = useState(null)

  return (
    <SectionWrapper id="projects">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-14">
          <SectionLabel text="Projects" />
          <SectionTitle>Things I've <span className="text-gradient">built</span></SectionTitle>
          <p className="text-white/40 font-body max-w-xl">
            A selection of real-world projects that showcase my ability to build full-stack systems end-to-end.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => {
            const c = colorMap[project.color]
            const Icon = project.icon

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                onHoverStart={() => setHovered(project.id)}
                onHoverEnd={() => setHovered(null)}
                className={`relative glass rounded-2xl border ${project.border} overflow-hidden group transition-all duration-300`}
                style={{
                  boxShadow: hovered === project.id ? `0 20px 60px ${project.glow}` : 'none',
                  transform: hovered === project.id ? 'translateY(-4px)' : 'none',
                }}
              >
                {/* Gradient top */}
                <div className={`h-1 w-full bg-gradient-to-r ${project.gradient.replace('/20', '').replace('/5', '')} absolute top-0 left-0`}
                  style={{ background: `linear-gradient(90deg, ${project.color === 'cyan' ? '#22D3EE' : project.color === 'violet' ? '#8B5CF6' : '#34D399'}, transparent)` }}
                />

                <div className="p-6 pt-7">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${project.gradient} border ${project.border} flex items-center justify-center`}>
                      <Icon size={20} className={c.icon} />
                    </div>
                    <div className="flex gap-2">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className={`w-8 h-8 rounded-lg glass border border-white/8 flex items-center justify-center text-white/30 transition-all duration-200 ${c.btn}`}
                      >
                        <Github size={14} />
                      </a>
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className={`w-8 h-8 rounded-lg glass border border-white/8 flex items-center justify-center text-white/30 transition-all duration-200 ${c.btn}`}
                        >
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-white mb-0.5">
                    {project.name}
                  </h3>
                  <p className={`font-mono text-xs ${c.tag} mb-3`}>{project.subtitle}</p>

                  {/* Description */}
                  <p className="text-white/45 font-body text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-1.5 mb-5">
                    {project.features.map(f => (
                      <div key={f} className="flex items-center gap-1.5">
                        <div className={`w-1 h-1 rounded-full ${c.icon} bg-current`} />
                        <span className="text-white/35 font-body text-xs">{f}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map(tag => (
                      <span
                        key={tag}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono border ${c.badge}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex justify-center mt-12"
        >
          <a
            href="https://github.com/scarlet-sypher"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-3 px-6 py-3 rounded-xl glass border border-white/8 hover:border-cyan-400/25 transition-all duration-200"
          >
            <Github size={18} className="text-white/40 group-hover:text-cyan-400 transition-colors" />
            <span className="font-body text-sm text-white/40 group-hover:text-white/70 transition-colors">
              View all projects on GitHub
            </span>
            <ArrowUpRight size={14} className="text-white/25 group-hover:text-cyan-400 transition-colors" />
          </a>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
