import React from 'react'
import { motion } from 'framer-motion'
import { BadgeCheck, Cloud, Brain, Building2 } from 'lucide-react'
import { SectionWrapper, SectionLabel, SectionTitle } from './SectionWrapper'

const certs = [
  {
    icon: Cloud,
    title: 'Cloud Computing',
    issuer: 'NPTEL — IIT Kharagpur',
    description: 'Comprehensive course covering cloud infrastructure, virtualization, deployment models, and distributed systems from one of India\'s premier technical institutes.',
    color: 'cyan',
    badge: 'NPTEL',
  },
  {
    icon: Brain,
    title: 'Oracle Cloud AI Foundations Associate',
    issuer: 'Oracle',
    description: 'Foundational certification in Oracle Cloud AI services, covering machine learning concepts, AI infrastructure, and cloud-based AI/ML tooling.',
    color: 'violet',
    badge: 'Oracle',
  },
  {
    icon: Building2,
    title: 'Software Engineering Simulation',
    issuer: 'JPMorgan Chase & Co.',
    description: 'Completed the JPMorgan Software Engineering virtual experience program, gaining exposure to real-world financial tech engineering workflows.',
    color: 'emerald',
    badge: 'JPMorgan',
  },
]

const colorMap = {
  cyan: {
    icon: 'text-cyan-400',
    badge: 'bg-cyan-400/10 text-cyan-400 border-cyan-400/20',
    border: 'border-cyan-400/10',
    glow: 'group-hover:shadow-cyan-400/10',
    dot: 'bg-cyan-400',
  },
  violet: {
    icon: 'text-violet-400',
    badge: 'bg-violet-400/10 text-violet-400 border-violet-400/20',
    border: 'border-violet-400/10',
    glow: 'group-hover:shadow-violet-400/10',
    dot: 'bg-violet-400',
  },
  emerald: {
    icon: 'text-emerald-400',
    badge: 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20',
    border: 'border-emerald-400/10',
    glow: 'group-hover:shadow-emerald-400/10',
    dot: 'bg-emerald-400',
  },
}

export default function Certifications() {
  return (
    <SectionWrapper id="certifications">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-14">
          <SectionLabel text="Certifications" />
          <SectionTitle>Certified <span className="text-gradient">Credentials</span></SectionTitle>
          <p className="text-white/40 font-body max-w-xl">
            Industry-recognized certifications from leading technology organizations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certs.map((cert, i) => {
            const c = colorMap[cert.color]
            const Icon = cert.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className={`glass gradient-border rounded-2xl p-6 border ${c.border} group hover:border-current transition-all duration-300 group-hover:shadow-lg ${c.glow}`}
              >
                <div className="flex items-start justify-between mb-5">
                  <div className={`w-12 h-12 rounded-xl glass border ${c.border} flex items-center justify-center`}>
                    <Icon size={22} className={c.icon} />
                  </div>
                  <span className={`px-3 py-1 rounded-full border text-[10px] font-mono tracking-wider uppercase ${c.badge}`}>
                    {cert.badge}
                  </span>
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
                  <span className={`font-mono text-xs ${c.icon} opacity-70`}>{cert.issuer}</span>
                </div>

                <h3 className="font-display text-white font-semibold text-base mb-3 leading-snug">
                  {cert.title}
                </h3>
                <p className="text-white/40 font-body text-sm leading-relaxed">
                  {cert.description}
                </p>

                <div className="mt-5 flex items-center gap-2">
                  <BadgeCheck size={14} className={c.icon} />
                  <span className="font-mono text-xs text-white/30">Verified Certificate</span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </SectionWrapper>
  )
}
