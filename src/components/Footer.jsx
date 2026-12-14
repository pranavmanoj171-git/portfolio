export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#050505]/90 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 lg:px-8">
        <p className="font-mono text-xs text-slate-500">
          © {new Date().getFullYear()} PRANAV MANOJ. ALL RIGHTS RESERVED.
        </p>
        <p className="font-mono text-xs text-slate-500">
          BUILT WITH <span className="text-[#00F5FF]">REACT</span> •{' '}
          <span className="text-[#2563EB]">TAILWIND</span> •{' '}
          <span className="text-[#8B5CF6]">FRAMER MOTION</span>
        </p>
      </div>
    </footer>
  );
}
