import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Github, Linkedin, Send, ArrowUpRight, Copy, CheckCheck } from 'lucide-react'
import { SectionWrapper, SectionLabel, SectionTitle } from './SectionWrapper'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState('')

  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(text)
    setCopied(key)
    setTimeout(() => setCopied(''), 2000)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const { name, email, message } = form
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)
    window.open(`mailto:ayushjha002@gmail.com?subject=${subject}&body=${body}`)
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <SectionWrapper id="contact">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-14">
          <SectionLabel text="Contact" />
          <SectionTitle>Let's <span className="text-gradient">Connect</span></SectionTitle>
          <p className="text-white/40 font-body max-w-xl">
            Open to full-time roles, freelance projects, and interesting collaborations.
            Drop me a message — I typically respond within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left: Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact details */}
            {[
              {
                key: 'email',
                icon: Mail,
                label: 'Email',
                value: 'ayushjha002@gmail.com',
                href: 'mailto:ayushjha002@gmail.com',
              },
              {
                key: 'phone',
                icon: Phone,
                label: 'Phone',
                value: '+91-9862820693',
                href: 'tel:+919862820693',
              },
            ].map(item => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.key}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="glass gradient-border rounded-xl p-5 flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center flex-shrink-0">
                    <Icon size={17} className="text-cyan-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-mono text-[10px] text-white/30 uppercase tracking-wider mb-0.5">{item.label}</p>
                    <a
                      href={item.href}
                      className="font-body text-sm text-white/65 hover:text-cyan-400 transition-colors truncate block"
                    >
                      {item.value}
                    </a>
                  </div>
                  <button
                    onClick={() => handleCopy(item.value, item.key)}
                    className="flex-shrink-0 p-2 rounded-lg glass border border-white/8 text-white/25 hover:text-cyan-400 hover:border-cyan-400/20 transition-all"
                  >
                    {copied === item.key ? <CheckCheck size={13} className="text-emerald-400" /> : <Copy size={13} />}
                  </button>
                </motion.div>
              )
            })}

            {/* Social links */}
            <div className="flex gap-3">
              {[
                { icon: Github, href: 'https://github.com/scarlet-sypher', label: 'GitHub' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/ayush-jha', label: 'LinkedIn' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl glass border border-white/8 hover:border-cyan-400/25 text-white/40 hover:text-cyan-400 transition-all duration-200 group"
                >
                  <Icon size={16} />
                  <span className="font-body text-sm">{label}</span>
                  <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>

            {/* Resume download */}
            <a
              href="/resume.pdf"
              download
              className="flex items-center justify-center gap-3 w-full py-3.5 rounded-xl font-body font-medium text-obsidian bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-300 hover:to-cyan-400 transition-all duration-200 glow-cyan group"
            >
              <span>Download Resume</span>
              <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass gradient-border rounded-2xl p-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="font-mono text-xs text-white/35 uppercase tracking-wider mb-2 block">Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                    className="w-full bg-white/3 border border-white/8 rounded-xl px-4 py-3 font-body text-sm text-white/70 placeholder-white/20 focus:outline-none focus:border-cyan-400/40 focus:bg-cyan-400/3 transition-all duration-200"
                  />
                </div>
                <div>
                  <label className="font-mono text-xs text-white/35 uppercase tracking-wider mb-2 block">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    placeholder="your@email.com"
                    className="w-full bg-white/3 border border-white/8 rounded-xl px-4 py-3 font-body text-sm text-white/70 placeholder-white/20 focus:outline-none focus:border-cyan-400/40 focus:bg-cyan-400/3 transition-all duration-200"
                  />
                </div>
              </div>
              <div>
                <label className="font-mono text-xs text-white/35 uppercase tracking-wider mb-2 block">Message</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full bg-white/3 border border-white/8 rounded-xl px-4 py-3 font-body text-sm text-white/70 placeholder-white/20 focus:outline-none focus:border-cyan-400/40 focus:bg-cyan-400/3 transition-all duration-200 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl font-body font-medium text-obsidian bg-gradient-to-r from-cyan-400 to-violet-500 hover:from-cyan-300 hover:to-violet-400 transition-all duration-200 glow-cyan group"
              >
                {sent ? (
                  <>
                    <CheckCheck size={17} />
                    <span>Message Sent!</span>
                  </>
                ) : (
                  <>
                    <Send size={16} className="group-hover:translate-x-0.5 transition-transform" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  )
}
