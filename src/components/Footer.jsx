import React from 'react'
import { Github, Linkedin, Mail, Heart } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/5 py-10">
      <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center text-obsidian font-display font-bold text-xs">
              AJ
            </div>
            <span className="font-display text-white/50 text-sm">Ayush Jha</span>
          </div>

          {/* Center text */}
          <p className="font-body text-white/25 text-xs flex items-center gap-1.5">
            Built with <Heart size={11} className="text-cyan-400 fill-current" /> using React & Tailwind CSS · {year}
          </p>

          {/* Social */}
          <div className="flex items-center gap-3">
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
                className="w-8 h-8 rounded-lg glass border border-white/8 flex items-center justify-center text-white/30 hover:text-cyan-400 hover:border-cyan-400/25 transition-all duration-200"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
