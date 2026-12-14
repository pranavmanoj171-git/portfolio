import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Mail, Terminal, Cpu, Sparkles } from 'lucide-react';
import MagneticButton from './MagneticButton';

const TYPING_PHRASES = [
  'Full-Stack Software Engineering',
  'Emerging Technologies & AI',
  'Product-Driven Innovation',
  'Tech Entrepreneurship',
];

export default function HeroSection() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Mouse-following 3D tilt for the developer visual
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-300, 300], [10, -10]), {
    stiffness: 150,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-10, 10]), {
    stiffness: 150,
    damping: 20,
  });

  useEffect(() => {
    const currentPhrase = TYPING_PHRASES[phraseIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setDisplayedText(currentPhrase.slice(0, displayedText.length + 1));
          if (displayedText.length + 1 === currentPhrase.length) {
            setTimeout(() => setIsDeleting(true), 1400);
          }
        } else {
          setDisplayedText(currentPhrase.slice(0, displayedText.length - 1));
          if (displayedText.length - 1 === 0) {
            setIsDeleting(false);
            setPhraseIndex((prev) => (prev + 1) % TYPING_PHRASES.length);
          }
        }
      },
      isDeleting ? 35 : 65
    );

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, phraseIndex]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - (rect.left + rect.width / 2));
    mouseY.set(e.clientY - (rect.top + rect.height / 2));
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen items-center pt-28 pb-20"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column: Typography & CTA */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#00F5FF]/25 bg-[#080D1A]/80 px-4 py-1.5 text-xs font-medium tracking-wider text-[#00F5FF]"
          >
            <Sparkles size={14} />
            <span>AMAL JYOTHI COLLEGE OF ENGINEERING • CSE</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            PRANAV{' '}
            <span className="bg-gradient-to-r from-[#00F5FF] via-[#2563EB] to-[#8B5CF6] bg-clip-text text-transparent">
              MANOJ
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 font-display text-xl font-medium text-slate-200 sm:text-2xl"
          >
            &ldquo;Building the Future, One Line of Code at a Time.&rdquo;
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-3 text-sm font-medium tracking-wide text-[#00F5FF]/90 sm:text-base"
          >
            Aspiring Software Engineer | CSE Student | Tech Entrepreneur.
          </motion.p>

          {/* Animated Typing Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="mt-5 flex items-center gap-2 font-mono text-sm text-slate-400"
          >
            <span className="text-[#8B5CF6]">&gt;_</span>
            <span>Focused on:</span>
            <span className="text-white">{displayedText}</span>
            <span className="inline-block h-4 w-[2px] animate-pulse bg-[#00F5FF]" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            I&apos;m a Computer Science and Engineering student passionate about software
            development, emerging technologies, innovation, and entrepreneurship. I enjoy
            transforming ideas into digital experiences and building solutions that can make a
            real-world impact.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#00F5FF] to-[#2563EB] px-6 py-3.5 text-sm font-semibold text-[#050505] shadow-[0_0_25px_rgba(0,245,255,0.3)] transition-all hover:shadow-[0_0_35px_rgba(0,245,255,0.5)]"
            >
              <span>Explore My Work</span>
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </MagneticButton>

            <MagneticButton
              href="#contact"
              className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#080D1A]/80 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-[#00F5FF]/50 hover:bg-[#080D1A]"
            >
              <Mail size={17} className="text-[#00F5FF]" />
              <span>Let&apos;s Connect</span>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right Column: Interactive 3D Futuristic Developer Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          style={{ perspective: 1000 }}
          className="lg:col-span-5"
        >
          <motion.div
            style={{ rotateX, rotateY }}
            className="glass-panel relative overflow-hidden rounded-3xl p-6 shadow-[0_0_60px_rgba(37,99,235,0.15)]"
          >
            {/* Glowing top accent */}
            <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#00F5FF] to-transparent" />

            {/* Terminal Header */}
            <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono text-xs text-slate-400">pranav.core.ts</span>
              <Terminal size={15} className="text-[#00F5FF]" />
            </div>

            {/* Code Block */}
            <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-300 sm:text-sm">
              <code>
                <span className="text-[#8B5CF6]">const</span>{' '}
                <span className="text-[#00F5FF]">engineer</span> = {'{\n'}
                {'  '}name:{' '}
                <span className="text-emerald-400">&quot;Pranav Manoj&quot;</span>,{'\n'}
                {'  '}degree:{' '}
                <span className="text-emerald-400">&quot;B.Tech CSE&quot;</span>,{'\n'}
                {'  '}institution:{' '}
                <span className="text-emerald-400">&quot;Amal Jyothi&quot;</span>,{'\n'}
                {'  '}mindset: [{'\n'}
                {'    '}<span className="text-amber-300">&quot;Systems Thinking&quot;</span>,{'\n'}
                {'    '}<span className="text-amber-300">&quot;Product Design&quot;</span>,{'\n'}
                {'    '}<span className="text-amber-300">&quot;Venture Building&quot;</span>
                {'\n  '}],{'\n'}
                {'  '}mission:{' '}
                <span className="text-[#00F5FF]">() =&gt;</span>{' '}
                <span className="text-emerald-400">&quot;Impact at Scale&quot;</span>
                {'\n};'}
              </code>
            </pre>

            {/* Bottom status bar */}
            <div className="mt-6 flex items-center justify-between rounded-xl border border-white/5 bg-[#050505]/70 px-4 py-2.5">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Cpu size={14} className="text-[#2563EB]" />
                <span>Status: Building &amp; Learning</span>
              </div>
              <span className="flex items-center gap-1.5 font-mono text-xs text-emerald-400">
                <span className="h-2 w-2 animate-ping rounded-full bg-emerald-400" />
                ONLINE
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
