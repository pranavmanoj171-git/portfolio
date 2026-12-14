import { motion, useScroll, useTransform } from 'framer-motion';

const PARTICLES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: `${(i * 17 + 7) % 96}%`,
  top: `${(i * 23 + 11) % 94}%`,
  size: (i % 3) + 1.5,
  duration: 6 + (i % 5) * 2,
  delay: (i % 4) * 0.8,
}));

export default function BackgroundEffects() {
  const { scrollYProgress } = useScroll();
  const yOrb1 = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const yOrb2 = useTransform(scrollYProgress, [0, 1], [0, 140]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Subtle animated cyber grid */}
      <motion.div
        animate={{ backgroundPosition: ['0px 0px', '64px 64px'] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        className="bg-cyber-grid absolute inset-0 opacity-70"
      />

      {/* Parallax gradient orbs */}
      <motion.div
        style={{ y: yOrb1 }}
        className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-[#2563EB]/12 blur-[140px]"
      />
      <motion.div
        style={{ y: yOrb2 }}
        className="absolute top-1/3 -right-40 h-[480px] w-[480px] rounded-full bg-[#8B5CF6]/12 blur-[140px]"
      />
      <div className="absolute bottom-0 left-1/3 h-[380px] w-[380px] rounded-full bg-[#00F5FF]/8 blur-[150px]" />

      {/* Floating particles */}
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          animate={{
            y: [0, -24, 0],
            opacity: [0.15, 0.65, 0.15],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut',
          }}
          className="absolute rounded-full bg-[#00F5FF]"
        />
      ))}
    </div>
  );
}
