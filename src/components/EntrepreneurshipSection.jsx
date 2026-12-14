import { motion } from 'framer-motion';
import {
  Flame,
  Boxes,
  Briefcase,
  Sparkles,
  TrendingUp,
  Compass,
} from 'lucide-react';

const VENTURE_PILLARS = [
  {
    icon: Flame,
    title: 'Startup Culture',
    description:
      'Thriving in fast-paced, high-ownership environments where bold ideas are tested and shipped rapidly.',
  },
  {
    icon: Boxes,
    title: 'Building Innovative Products',
    description:
      'Crafting software products that solve genuine user pain points with clarity and technical excellence.',
  },
  {
    icon: Briefcase,
    title: 'Business & Technology',
    description:
      'Bridging engineering execution with product strategy, user acquisition, and sustainable value creation.',
  },
  {
    icon: Sparkles,
    title: 'Creative Problem-Solving',
    description:
      'Approaching ambiguous challenges from first principles to uncover non-obvious opportunities.',
  },
  {
    icon: TrendingUp,
    title: 'Turning Ideas into Businesses',
    description:
      'Transforming prototypes and hackathon concepts into viable, scalable digital ventures.',
  },
  {
    icon: Compass,
    title: 'Future Tech Ventures',
    description:
      'Exploring emerging frontiers in AI, developer tools, and next-generation software platforms.',
  },
];

export default function EntrepreneurshipSection() {
  return (
    <section id="entrepreneurship" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-3xl"
        >
          <span className="font-mono text-xs tracking-widest text-[#8B5CF6] uppercase">
            // 05. Founder Mindset
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">
            Think Beyond{' '}
            <span className="bg-gradient-to-r from-[#00F5FF] to-[#8B5CF6] bg-clip-text text-transparent">
              Code.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
            Great engineering is only half the equation. I&apos;m deeply interested in how
            technology creates leverage, shapes markets, and builds meaningful companies.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VENTURE_PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-panel glass-panel-hover group rounded-2xl p-6"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#8B5CF6] transition-colors group-hover:border-[#00F5FF]/40 group-hover:text-[#00F5FF]">
                  <Icon size={21} />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
