import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";

const ProjectCard = ({ project }) => (
  <motion.article
    className="group relative overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white/80 p-6 backdrop-blur-md transition-all duration-300 dark:border-cyan-400/10 dark:bg-slate-900/70"
    whileHover={{
      scale: 1.02,
      borderColor: "rgba(0, 255, 255, 0.4)",
      boxShadow: "0 0 30px -10px rgba(0,255,255,0.2)",
    }}
  >
    {/* Subtle gradient overlay on hover */}
    <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 via-transparent to-purple-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

    {/* Top glow line */}
    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

    <div className="flex items-center justify-between gap-4 mb-4">
      <h3 className="text-xl font-bold text-slate-900 transition-all duration-300 group-hover:bg-gradient-to-r group-hover:from-cyan-600 group-hover:to-purple-600 group-hover:bg-clip-text group-hover:text-transparent dark:text-white dark:group-hover:from-cyan-300 dark:group-hover:to-purple-300">
        {project.title}
      </h3>
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300 border border-cyan-400/20 group-hover:bg-cyan-500/20 transition-all duration-300 text-sm font-mono">
        {String(project.id).padStart(2, "0")}
      </span>
    </div>

    <p className="mb-5 leading-relaxed text-slate-700 dark:text-slate-400">{project.description}</p>

    {/* Tech stack pills */}
    {project.tech && (
      <div className="flex flex-wrap gap-2 mb-5">
        {project.tech.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-1 text-xs text-cyan-600 transition-colors hover:bg-cyan-400/10 dark:text-cyan-300"
          >
            {tech}
          </span>
        ))}
      </div>
    )}

    <a
      href={project.link}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 text-cyan-600 transition-colors hover:text-cyan-700 dark:text-cyan-300 dark:hover:text-cyan-200 group/link"
    >
      <span className="font-medium">View project</span>
      <HiArrowRight className="transition-transform duration-300 group-hover/link:translate-x-1" />
    </a>
  </motion.article>
);

export default ProjectCard;