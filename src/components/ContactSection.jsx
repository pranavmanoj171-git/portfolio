import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Code2, Briefcase, AtSign, Send, CheckCircle2 } from 'lucide-react';
import MagneticButton from './MagneticButton';

/**
 * Editable Contact & Social Links:
 * Replace placeholder URLs and email with your actual profiles.
 */
const SOCIAL_LINKS = [
  {
    name: 'Email',
    value: 'pranav.manoj@example.com',
    href: 'mailto:pranav.manoj@example.com',
    icon: Mail,
  },
  {
    name: 'GitHub',
    value: 'github.com/pranavmanoj',
    href: 'https://github.com/pranavmanoj',
    icon: Code2,
  },
  {
    name: 'LinkedIn',
    value: 'linkedin.com/in/pranavmanoj',
    href: 'https://linkedin.com/in/pranavmanoj',
    icon: Briefcase,
  },
  {
    name: 'X / Twitter',
    value: 'x.com/pranavmanoj',
    href: 'https://x.com/pranavmanoj',
    icon: AtSign,
  },
];

export default function ContactSection() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    setSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <span className="font-mono text-xs tracking-widest text-[#00F5FF] uppercase">
            // 06. Get In Touch
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Let&apos;s Build Something Meaningful
          </h2>
          <p className="mt-4 text-base text-slate-400">
            Open to software engineering opportunities, startup collaborations, and innovative
            tech discussions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="glass-panel rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block font-mono text-xs text-slate-400 uppercase"
                >
                  Your Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full rounded-xl border border-white/10 bg-[#050505]/80 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-colors focus:border-[#00F5FF]"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block font-mono text-xs text-slate-400 uppercase"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="john@example.com"
                  className="w-full rounded-xl border border-white/10 bg-[#050505]/80 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-colors focus:border-[#00F5FF]"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="message"
                className="mb-2 block font-mono text-xs text-slate-400 uppercase"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                required
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                placeholder="Tell me about your project, idea, or opportunity..."
                className="w-full resize-none rounded-xl border border-white/10 bg-[#050505]/80 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-colors focus:border-[#00F5FF]"
              />
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <MagneticButton
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00F5FF] to-[#2563EB] px-6 py-3 text-sm font-semibold text-[#050505] shadow-[0_0_20px_rgba(0,245,255,0.25)] transition-all hover:shadow-[0_0_30px_rgba(0,245,255,0.45)]"
              >
                <Send size={16} />
                <span>Send Message</span>
              </MagneticButton>

              {submitted && (
                <motion.span
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="inline-flex items-center gap-1.5 text-sm text-emerald-400"
                >
                  <CheckCircle2 size={16} />
                  Message queued!
                </motion.span>
              )}
            </div>
          </motion.form>

          {/* Social & Direct Links */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            {SOCIAL_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target={item.name === 'Email' ? undefined : '_blank'}
                  rel={item.name === 'Email' ? undefined : 'noreferrer'}
                  className="glass-panel glass-panel-hover group flex items-center gap-4 rounded-2xl p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#050505]/70 text-[#00F5FF] transition-colors group-hover:border-[#00F5FF]/40">
                    <Icon size={20} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-slate-400 uppercase">{item.name}</p>
                    <p className="truncate text-sm font-medium text-white group-hover:text-[#00F5FF]">
                      {item.value}
                    </p>
                  </div>
                </a>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
