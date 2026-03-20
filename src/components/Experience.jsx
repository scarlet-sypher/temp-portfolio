import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react'
import { SectionWrapper, SectionLabel, SectionTitle } from './SectionWrapper'

const experiences = [
  {
    company: 'Orbosis Global Pvt. Ltd.',
    role: 'MERN Stack Developer Intern',
    period: 'Oct 2025 – Jan 2026',
    location: 'Remote',
    type: 'Internship',
    color: 'cyan',
    highlights: [
      'Built and deployed a production-grade full-stack web app for a women empowerment NGO',
      'Developed scalable REST APIs with Express.js and Node.js backend architecture',
      'Designed and implemented fully responsive UI using React.js and Tailwind CSS',
      'Integrated Android mobile app with the backend via REST APIs',
    ],
    tech: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'REST APIs', 'Tailwind CSS'],
  },
]

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-14">
          <SectionLabel text="Experience" />
          <SectionTitle>Work <span className="text-gradient">Experience</span></SectionTitle>
          <p className="text-white/40 font-body max-w-xl">
            Real-world experience building production applications that serve actual users.
          </p>
        </div>

        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-6 top-8 bottom-0 w-px bg-gradient-to-b from-cyan-400/40 via-violet-400/20 to-transparent hidden sm:block" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="relative sm:pl-20"
              >
                {/* Timeline dot */}
                <div className="absolute left-0 top-6 w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400/20 to-violet-500/20 border border-cyan-400/30 flex items-center justify-center hidden sm:flex">
                  <Briefcase size={18} className="text-cyan-400" />
                </div>

                {/* Card */}
                <div className="glass gradient-border rounded-2xl p-6 sm:p-8 hover:border-cyan-400/20 transition-all duration-300 group">
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2.5 py-0.5 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 font-mono text-[10px] tracking-wider uppercase">
                          {exp.type}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-400/10 border border-emerald-400/20 text-emerald-400 font-mono text-[10px]">
                          ● Active
                        </span>
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-2">
                        {exp.role}
                      </h3>
                      <p className="font-body text-cyan-400 font-medium mt-0.5">{exp.company}</p>
                    </div>
                    <div className="flex flex-col gap-1.5 text-right">
                      <div className="flex items-center gap-1.5 text-white/35 text-xs font-mono justify-end">
                        <Calendar size={12} />
                        {exp.period}
                      </div>
                      <div className="flex items-center gap-1.5 text-white/30 text-xs font-mono justify-end">
                        <MapPin size={12} />
                        {exp.location}
                      </div>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="space-y-3 mb-6">
                    {exp.highlights.map((point, j) => (
                      <motion.div
                        key={j}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + j * 0.08 }}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle2 size={15} className="text-cyan-400/60 mt-0.5 flex-shrink-0" />
                        <span className="text-white/55 font-body text-sm leading-relaxed">{point}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map(t => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-lg glass border border-white/8 font-mono text-xs text-white/40 hover:text-cyan-400 hover:border-cyan-400/20 transition-all duration-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
