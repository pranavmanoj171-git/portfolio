import { motion } from 'framer-motion';
import { Code2, Lightbulb, Rocket, Layers } from 'lucide-react';

const PILLARS = [
  {
    icon: Code2,
    title: 'Software Engineering',
    description:
      'Writing clean, scalable, and maintainable code across full-stack architectures and core algorithms.',
  },
  {
    icon: Lightbulb,
    title: 'Creative Problem-Solving',
    description:
      'Breaking down complex technical challenges into structured, elegant, and practical solutions.',
  },
  {
    icon: Layers,
    title: 'Innovative Products',
    description:
      'Designing user-centric digital experiences that blend strong engineering with intuitive interfaces.',
  },
  {
    icon: Rocket,
    title: 'Entrepreneurial Mindset',
    description:
      'Looking beyond implementation to understand market needs, product viability, and real-world impact.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-3xl"
        >
          <span className="font-mono text-xs tracking-widest text-[#00F5FF] uppercase">
            // 01. About Me
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Engineering with Purpose &amp; Vision
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">
            I&apos;m <span className="font-semibold text-white">Pranav Manoj</span>, a Computer
            Science and Engineering student at{' '}
            <span className="text-slate-200">Amal Jyothi College of Engineering</span>. Driven by
            curiosity and a builder&apos;s mindset, I explore the intersection of software
            engineering, creative problem-solving, innovative product development, and
            entrepreneurship.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass-panel glass-panel-hover group rounded-2xl p-6"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#00F5FF]/25 bg-[#00F5FF]/10 text-[#00F5FF] transition-transform duration-300 group-hover:scale-110">
                  <Icon size={22} />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
