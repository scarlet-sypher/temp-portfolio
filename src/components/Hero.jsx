import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowDown, ExternalLink } from 'lucide-react'

const roles = [
  'Full Stack Developer',
  'MERN Stack Engineer',
  'AI-Driven Systems',
  'Problem Solver',
]

function useTypewriter(words, speed = 80, pause = 2000) {
  const [display, setDisplay] = useState('')
  const [idx, setIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[idx % words.length]
    let timeout

    if (!deleting && display === word) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && display === '') {
      setDeleting(false)
      setIdx(i => (i + 1) % words.length)
    } else {
      timeout = setTimeout(() => {
        setDisplay(prev =>
          deleting ? prev.slice(0, -1) : word.slice(0, prev.length + 1)
        )
      }, deleting ? speed / 2 : speed)
    }

    return () => clearTimeout(timeout)
  }, [display, deleting, idx, words, speed, pause])

  return display
}

export default function Hero() {
  const typed = useTypewriter(roles)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  }
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background glow orbs */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-cyan-500/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-violet-500/8 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-400/3 rounded-full blur-[150px] pointer-events-none" />

      {/* Grid */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

      {/* Floating decorative elements */}
      <motion.div
        animate={{ y: [0, -16, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-32 right-16 w-20 h-20 rounded-xl border border-cyan-400/10 bg-cyan-400/3 backdrop-blur-sm hidden lg:flex items-center justify-center"
      >
        <span className="font-mono text-xs text-cyan-400/50">{'<>'}</span>
      </motion.div>
      <motion.div
        animate={{ y: [0, 14, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-40 left-12 w-16 h-16 rounded-lg border border-violet-400/10 bg-violet-400/3 backdrop-blur-sm hidden lg:flex items-center justify-center"
      >
        <span className="font-mono text-xs text-violet-400/50">{'{}'}</span>
      </motion.div>
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute top-1/2 right-8 w-12 h-12 rounded-full border border-emerald-400/10 hidden xl:block"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start max-w-4xl"
        >
          {/* Greeting badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan-400/20 text-cyan-400 font-mono text-xs tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              AVAILABLE FOR WORK
            </div>
          </motion.div>

          {/* Main heading */}
          <motion.div variants={itemVariants} className="mb-4">
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-none">
              <span className="block text-white/90">Hi, I'm</span>
              <span className="block text-gradient mt-1">Ayush Jha</span>
            </h1>
          </motion.div>

          {/* Typewriter */}
          <motion.div variants={itemVariants} className="mb-6 h-10">
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm text-white/30">{'>'}</span>
              <span className="font-mono text-lg sm:text-xl text-cyan-400">
                {typed}
              </span>
              <span className="typewriter-cursor" />
            </div>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-white/50 font-body text-lg max-w-2xl leading-relaxed mb-10"
          >
            Building scalable, high-performance web applications with the MERN stack.
            Passionate about AI-driven systems, clean architecture, and crafting experiences
            that make an impact. Based in India.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-12">
            <a
              href="#projects"
              className="group relative px-8 py-3.5 rounded-xl font-body font-medium text-obsidian bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-300 hover:to-cyan-400 transition-all duration-200 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                View My Work
                <ExternalLink size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </a>
            <a
              href="#contact"
              className="px-8 py-3.5 rounded-xl font-body font-medium text-white glass border border-white/10 hover:border-cyan-400/30 hover:bg-cyan-400/5 transition-all duration-200"
            >
              Get In Touch
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div variants={itemVariants} className="flex items-center gap-6">
            <div className="flex items-center gap-4">
              {[
                { icon: Github, href: 'https://github.com/scarlet-sypher', label: 'GitHub' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/ayush-jha', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:ayushjha002@gmail.com', label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-lg glass border border-white/10 flex items-center justify-center text-white/40 hover:text-cyan-400 hover:border-cyan-400/30 transition-all duration-200 group"
                >
                  <Icon size={18} className="group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
            <div className="h-px w-16 bg-gradient-to-r from-white/10 to-transparent" />
            <span className="font-mono text-xs text-white/25">@scarlet-sypher</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] text-white/25 tracking-widest">SCROLL</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown size={14} className="text-white/25" />
        </motion.div>
      </motion.div>
    </section>
  )
}
