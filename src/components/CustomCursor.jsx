import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const cursorX = useSpring(0, { stiffness: 450, damping: 32, mass: 0.4 });
  const cursorY = useSpring(0, { stiffness: 450, damping: 32, mass: 0.4 });
  const glowX = useSpring(0, { stiffness: 120, damping: 24, mass: 0.8 });
  const glowY = useSpring(0, { stiffness: 120, damping: 24, mass: 0.8 });

  useEffect(() => {
    // Disable custom cursor on touch/coarse pointer devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const handleMouseMove = (e) => {
      setIsVisible(true);
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      glowX.set(e.clientX);
      glowY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      const target = e.target.closest('a, button, input, textarea, [data-cursor="pointer"]');
      setIsHovering(Boolean(target));
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [cursorX, cursorY, glowX, glowY]);

  if (!isVisible) return null;

  return (
    <>
      {/* Ambient cursor glow */}
      <motion.div
        style={{ x: glowX, y: glowY }}
        className="pointer-events-none fixed top-0 left-0 z-30 -translate-x-1/2 -translate-y-1/2"
      >
        <div className="h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(0,245,255,0.08)_0%,rgba(37,99,235,0.03)_45%,transparent_70%)] blur-xl" />
      </motion.div>

      {/* Outer ring */}
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        animate={{
          scale: isHovering ? 1.65 : 1,
          borderColor: isHovering ? 'rgba(0, 245, 255, 0.85)' : 'rgba(0, 245, 255, 0.4)',
        }}
        transition={{ duration: 0.18 }}
        className="pointer-events-none fixed top-0 left-0 z-50 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border mix-blend-screen"
      />

      {/* Inner dot */}
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        animate={{ scale: isHovering ? 0.5 : 1 }}
        className="pointer-events-none fixed top-0 left-0 z-50 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00F5FF] shadow-[0_0_10px_#00F5FF]"
      />
    </>
  );
}
