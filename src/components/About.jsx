import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, MapPin, Code2, Sparkles } from 'lucide-react'
import { SectionWrapper, SectionLabel, SectionTitle } from './SectionWrapper'

const stats = [
  { value: '150+', label: 'DSA Problems' },
  { value: '8.94', label: 'CGPA' },
  { value: '5★', label: 'HackerRank PS' },
  { value: '3+', label: 'Projects Built' },
]

export default function About() {
  return (
    <SectionWrapper id="about">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <SectionLabel text="About Me" />
            <SectionTitle>
              Crafting digital{' '}
              <span className="text-gradient">experiences</span> that matter
            </SectionTitle>
            <div className="space-y-4 text-white/55 font-body leading-relaxed text-[15px]">
              <p>
                I'm a B.Tech CSE student at Lovely Professional University with a deep passion for 
                full-stack development. I specialize in the MERN stack and love building products 
                that are fast, scalable, and intuitive.
              </p>
              <p>
                During my internship at <span className="text-cyan-400 font-medium">Orbosis Global Pvt. Ltd.</span>, 
                I built and deployed a production-grade full-stack web application for a women empowerment NGO — 
                from REST APIs to responsive UI and Android integration.
              </p>
              <p>
                I believe great code is like great writing — it's not just about correctness, 
                but clarity, elegance, and purpose.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                { icon: GraduationCap, text: 'LPU — B.Tech CSE' },
                { icon: MapPin, text: 'India' },
                { icon: Code2, text: 'MERN Stack' },
                { icon: Sparkles, text: 'AI-Driven Dev' },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg glass border border-white/8 text-white/50 text-sm"
                >
                  <Icon size={14} className="text-cyan-400" />
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Stats + Card */}
          <div className="flex flex-col gap-6">
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="glass gradient-border rounded-xl p-5 group hover:border-cyan-400/20 transition-all duration-300"
                >
                  <div className="font-display text-3xl font-bold text-gradient mb-1">
                    {s.value}
                  </div>
                  <div className="font-body text-xs text-white/40 uppercase tracking-wider">
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Education card */}
            <div className="glass gradient-border rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400/20 to-violet-500/20 border border-cyan-400/20 flex items-center justify-center flex-shrink-0">
                  <GraduationCap size={22} className="text-cyan-400" />
                </div>
                <div>
                  <p className="font-mono text-xs text-white/30 mb-1">EDUCATION</p>
                  <h3 className="font-display text-white font-semibold">B.Tech Computer Science</h3>
                  <p className="text-white/50 text-sm mt-0.5">Lovely Professional University</p>
                  <div className="flex items-center gap-3 mt-3">
                    <span className="px-2.5 py-1 rounded-md bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 font-mono text-xs">CGPA: 8.94</span>
                    <span className="text-white/25 text-xs font-mono">2022 – 2026</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
