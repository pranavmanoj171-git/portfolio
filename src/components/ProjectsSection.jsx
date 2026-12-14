import { motion } from 'framer-motion';
import { Code2, ExternalLink, FolderGit2 } from 'lucide-react';

/**
 * Editable Projects List:
 * Replace titles, descriptions, tags, and URLs with your actual projects.
 */
const PROJECTS = [
  {
    title: 'AI-Powered Developer Workspace',
    description:
      'A next-generation productivity hub integrating real-time code analysis, automated task workflows, and clean dark-mode ergonomics.',
    tags: ['React', 'Python', 'Tailwind CSS', 'REST API'],
    github: 'https://github.com/yourusername/project-1',
    demo: 'https://demo-placeholder.example.com',
  },
  {
    title: 'Smart Campus Connect',
    description:
      'A centralized digital platform for college students to collaborate on hackathons, share resources, and track technical events.',
    tags: ['JavaScript', 'React', 'Node.js', 'Database'],
    github: 'https://github.com/yourusername/project-2',
    demo: 'https://demo-placeholder.example.com',
  },
  {
    title: 'Algorithmic Visualizer Engine',
    description:
      'Interactive visualization tool for graph traversal, sorting, and dynamic programming algorithms built for deep CS intuition.',
    tags: ['C++', 'JavaScript', 'Data Structures', 'UI/UX'],
    github: 'https://github.com/yourusername/project-3',
    demo: 'https://demo-placeholder.example.com',
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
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
              // 03. Featured Work
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              Selected Projects
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Engineering solutions crafted with performance, scalability, and user experience in
            mind.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass-panel glass-panel-hover group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6"
            >
              {/* Subtle top gradient border on hover */}
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#00F5FF] via-[#2563EB] to-[#8B5CF6] opacity-40 transition-opacity group-hover:opacity-100" />

              <div>
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#2563EB]/30 bg-[#2563EB]/10 text-[#00F5FF]">
                    <FolderGit2 size={22} />
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} GitHub`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-[#00F5FF]/50 hover:text-[#00F5FF]"
                    >
                      <Code2 size={16} />
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} Live Demo`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-[#00F5FF]/50 hover:text-[#00F5FF]"
                    >
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>

                <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-[#00F5FF]">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {project.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-white/5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-[#050505]/60 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
