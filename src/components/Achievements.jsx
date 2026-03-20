import React from 'react'
import { motion } from 'framer-motion'
import { Trophy, Star, Code2, Zap } from 'lucide-react'
import { SectionWrapper, SectionLabel, SectionTitle } from './SectionWrapper'

const achievements = [
  {
    icon: Code2,
    title: '150+ DSA Problems',
    subtitle: 'LeetCode',
    description: 'Consistently solved data structures and algorithms problems covering arrays, trees, graphs, dynamic programming, and more.',
    color: 'cyan',
    value: '150+',
    gradient: 'from-cyan-400/10 to-transparent',
    border: 'border-cyan-400/15',
  },
  {
    icon: Star,
    title: '5★ Problem Solving',
    subtitle: 'HackerRank',
    description: 'Achieved the highest 5-star badge in Problem Solving on HackerRank, demonstrating strong algorithmic thinking.',
    color: 'violet',
    value: '5★',
    gradient: 'from-violet-400/10 to-transparent',
    border: 'border-violet-400/15',
  },
  {
    icon: Trophy,
    title: '4★ Java Developer',
    subtitle: 'HackerRank',
    description: 'Earned a 4-star Java badge through rigorous challenges in object-oriented programming, collections, and advanced Java.',
    color: 'emerald',
    value: '4★',
    gradient: 'from-emerald-400/10 to-transparent',
    border: 'border-emerald-400/15',
  },
]

const colorMap = {
  cyan: { icon: 'text-cyan-400', num: 'text-cyan-400', glow: 'rgba(34,211,238,0.08)' },
  violet: { icon: 'text-violet-400', num: 'text-violet-400', glow: 'rgba(139,92,246,0.08)' },
  emerald: { icon: 'text-emerald-400', num: 'text-emerald-400', glow: 'rgba(52,211,153,0.08)' },
}

export default function Achievements() {
  return (
    <SectionWrapper id="achievements">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-14">
          <SectionLabel text="Achievements" />
          <SectionTitle>Notable <span className="text-gradient">Achievements</span></SectionTitle>
          <p className="text-white/40 font-body max-w-xl">
            Competitive programming milestones and platform recognitions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievements.map((ach, i) => {
            const c = colorMap[ach.color]
            const Icon = ach.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className={`glass gradient-border rounded-2xl p-7 border ${ach.border} group transition-all duration-300`}
                style={{ '--glow': c.glow }}
              >
                {/* Big number */}
                <div className={`font-display text-5xl font-black ${c.num} mb-4 opacity-80 group-hover:opacity-100 transition-opacity`}>
                  {ach.value}
                </div>

                {/* Icon + label */}
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${ach.gradient} border ${ach.border} flex items-center justify-center`}>
                    <Icon size={17} className={c.icon} />
                  </div>
                  <div>
                    <p className="font-display text-white font-semibold text-sm leading-tight">{ach.title}</p>
                    <p className={`font-mono text-[10px] ${c.icon} opacity-60`}>{ach.subtitle}</p>
                  </div>
                </div>

                <p className="text-white/40 font-body text-sm leading-relaxed">{ach.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </SectionWrapper>
  )
}
