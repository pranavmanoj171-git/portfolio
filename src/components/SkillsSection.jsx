import { motion } from 'framer-motion';
import {
  Code,
  Coffee,
  Cpu,
  Globe,
  Braces,
  Atom,
  Server,
  Database,
  GitBranch,
  TerminalSquare,
  Puzzle,
  Palette,
} from 'lucide-react';

/**
 * Editable Skills Configuration:
 * Update `level` (0-100) and `tag` to reflect your exact proficiency.
 */
const SKILLS = [
  { name: 'Python', category: 'Language', level: 80, icon: Code },
  { name: 'Java', category: 'Language', level: 75, icon: Coffee },
  { name: 'C and C++', category: 'Systems', level: 78, icon: Cpu },
  { name: 'HTML and CSS', category: 'Frontend', level: 88, icon: Globe },
  { name: 'JavaScript', category: 'Frontend', level: 82, icon: Braces },
  { name: 'React', category: 'Framework', level: 80, icon: Atom },
  { name: 'Backend Development', category: 'Architecture', level: 72, icon: Server },
  { name: 'Database Management', category: 'Data', level: 74, icon: Database },
  { name: 'Data Structures and Algorithms', category: 'Core CS', level: 78, icon: GitBranch },
  { name: 'Software Engineering', category: 'Engineering', level: 76, icon: TerminalSquare },
  { name: 'Problem Solving', category: 'Mindset', level: 85, icon: Puzzle },
  { name: 'UI/UX Design', category: 'Design', level: 75, icon: Palette },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <span className="font-mono text-xs tracking-widest text-[#00F5FF] uppercase">
              // 02. Technical Arsenal
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              Skills &amp; Capabilities
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Core languages, frameworks, and engineering fundamentals powering my projects.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SKILLS.map((skill, idx) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                whileHover={{ y: -4 }}
                className="glass-panel glass-panel-hover group rounded-2xl p-5"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#050505]/70 text-[#00F5FF] transition-colors group-hover:border-[#00F5FF]/40">
                    <Icon size={20} />
                  </div>
                  <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-slate-400">
                    {skill.category}
                  </span>
                </div>

                <h3 className="font-display text-base font-semibold text-white">
                  {skill.name}
                </h3>

                {/* Animated skill indicator */}
                <div className="mt-4">
                  <div className="mb-1.5 flex items-center justify-between font-mono text-xs text-slate-400">
                    <span>Proficiency</span>
                    <span className="text-[#00F5FF]">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.9, delay: 0.15 + idx * 0.03, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-[#00F5FF] via-[#2563EB] to-[#8B5CF6]"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
