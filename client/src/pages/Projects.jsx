import { motion } from "framer-motion";
import projects from "../data/projects.json";
import ProjectCard from "../components/ProjectCard";
import SectionWrapper from "../components/SectionWrapper";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const Projects = () => (
  <SectionWrapper id="projects">
    <div className="py-24 max-w-6xl mx-auto">
      {/* Animated heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-14"
      >
        <h2 className="text-4xl md:text-5xl font-extrabold inline-block">
          <span className="bg-gradient-to-r from-cyan-500 to-purple-500 bg-clip-text text-transparent dark:from-cyan-300 dark:to-purple-300">
            Projects
          </span>
        </h2>
        <div className="mt-2 h-1 w-24 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 dark:from-cyan-400 dark:to-purple-400" />
      </motion.div>

      <motion.div
        className="grid gap-6 md:grid-cols-2"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {projects.map((project) => (
          <motion.div key={project.id} variants={itemVariants}>
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  </SectionWrapper>
);

export default Projects;