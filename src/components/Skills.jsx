import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { SectionWrapper, SectionLabel, SectionTitle } from './SectionWrapper'

const skillCategories = [
  {
    label: 'Languages',
    color: 'from-cyan-400 to-cyan-500',
    glow: 'rgba(34,211,238,0.15)',
    skills: [
      { name: 'Java', level: 85 },
      { name: 'JavaScript', level: 90 },
      { name: 'Python', level: 78 },
      { name: 'C/C++', level: 75 },
      { name: 'PHP', level: 65 },
    ],
  },
  {
    label: 'Frameworks',
    color: 'from-violet-400 to-violet-500',
    glow: 'rgba(139,92,246,0.15)',
    skills: [
      { name: 'React.js', level: 92 },
      { name: 'Node.js', level: 88 },
      { name: 'Express.js', level: 86 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'Redux', level: 78 },
    ],
  },
  {
    label: 'Tools & Databases',
    color: 'from-emerald-400 to-cyan-400',
    glow: 'rgba(52,211,153,0.15)',
    skills: [
      { name: 'MongoDB', level: 85 },
      { name: 'Git', level: 88 },
      { name: 'Docker', level: 70 },
      { name: 'PostgreSQL', level: 75 },
      { name: 'MySQL', level: 80 },
    ],
  },
]

const techTags = [
  'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO',
  'Redux', 'Docker', 'Git', 'REST APIs', 'Tailwind CSS',
  'GSAP', 'JWT Auth', 'DSA', 'Linux (Arch)', 'PostgreSQL',
]

function SkillBar({ name, level, color, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <div ref={ref} className="group">
      <div className="flex justify-between items-center mb-1.5">
        <span className="font-body text-sm text-white/60 group-hover:text-white/80 transition-colors">{name}</span>
        <span className="font-mono text-xs text-white/30">{level}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay: index * 0.1, ease: 'easeOut' }}
          className={`h-full bg-gradient-to-r ${color} rounded-full relative overflow-hidden`}
        >
          <div className="absolute inset-0 bg-white/20 -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
        </motion.div>
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-14">
          <SectionLabel text="Skills" />
          <SectionTitle>Technical <span className="text-gradient">Arsenal</span></SectionTitle>
          <p className="text-white/40 font-body max-w-xl">
            A curated stack I use to build fast, scalable, and maintainable applications.
          </p>
        </div>

        {/* Skill category cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.15, duration: 0.5 }}
              className="glass gradient-border rounded-2xl p-6 hover:border-cyan-400/15 transition-all duration-300"
              style={{ boxShadow: `0 8px 40px ${cat.glow}` }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`h-1 w-8 rounded-full bg-gradient-to-r ${cat.color}`} />
                <span className="font-display text-white font-semibold text-sm uppercase tracking-wider">
                  {cat.label}
                </span>
              </div>
              <div className="space-y-4">
                {cat.skills.map((skill, i) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    color={cat.color}
                    index={i}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech tag cloud */}
        <div className="flex flex-wrap gap-2.5">
          {techTags.map((tag, i) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="px-3.5 py-1.5 rounded-full glass border border-white/8 font-mono text-xs text-white/45 hover:text-cyan-400 hover:border-cyan-400/25 transition-all duration-200 cursor-default"
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
