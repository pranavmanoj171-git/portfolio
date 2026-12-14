import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, MapPin } from 'lucide-react';

export default function EducationSection() {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span className="font-mono text-xs tracking-widest text-[#00F5FF] uppercase">
            // 04. Academic Foundation
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Education
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-8 sm:p-10"
        >
          <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-[#2563EB]/15 blur-3xl" />

          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#00F5FF]/30 bg-[#00F5FF]/10 text-[#00F5FF]">
                <GraduationCap size={28} />
              </div>

              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-3 py-1 font-mono text-xs text-[#8B5CF6]">
                  <span>B.Tech • Computer Science &amp; Engineering</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                  Amal Jyothi College of Engineering
                </h3>
                <p className="mt-2 flex items-center gap-2 text-sm text-slate-300">
                  <BookOpen size={16} className="text-[#00F5FF]" />
                  <span>Department: Computer Science and Engineering (CSE)</span>
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm text-slate-400">
                  <MapPin size={16} className="text-slate-500" />
                  <span>Kanjirappally, Kerala, India</span>
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#050505]/70 px-6 py-4 md:text-right">
              <span className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                Focus Areas
              </span>
              <p className="mt-1 text-sm font-medium text-slate-200">
                Algorithms • Systems • Software Design
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
