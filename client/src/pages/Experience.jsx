import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";
import { HiOutlineBriefcase, HiDownload } from "react-icons/hi";
import { GoDotFill } from "react-icons/go";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const experiences = [
  {
    id: 1,
    role: "Full Stack Developer Intern",
    company: "Akiyam Solutions Private Limited",
    duration: "Jan 2026 — May 2026",
    bullets: [
      "Developed an Agentic AI-powered knowledge management platform using React.js, FastAPI, PostgreSQL, Pinecone, and Redis.",
      "Implemented LangGraph-based multi-agent workflows for document processing, semantic search, and AI-powered question answering.",
      "Built RESTful APIs for document upload, vector indexing, and retrieval with accurate citations.",
      "Collaborated in an Agile environment using GitLab, contributing to code reviews, sprint planning, and deployments.",
    ],
    certificate: "/certificates/akiyam_certificate.pdf", // 👈 put your real file path
  },
  {
    id: 2,
    role: "Android Developer Intern",
    company: "UEF EdTech Pvt. Ltd.",
    duration: "Jun 2023 — Jul 2023",
    bullets: [
      "Developed Android application features using Java/XML with a focus on responsive UI and maintainability.",
      "Integrated Firebase services and followed MVC architecture for structured application design.",
      "Utilized Git for version control and collaborated with the team to ensure smooth integration.",
    ],
    certificate: "/certificates/uef_certificate.pdf", // 👈 put your real file path
  },
];

const Experience = () => (
  <SectionWrapper id="experience">
    <motion.div
      className="mx-auto max-w-4xl py-24"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.div variants={itemVariants} className="mb-16">
        <h2 className="inline-block text-4xl font-extrabold md:text-5xl">
          <span className="bg-gradient-to-r from-cyan-500 to-purple-500 bg-clip-text text-transparent dark:from-cyan-300 dark:to-purple-300">
            Experience
          </span>
        </h2>
        <div className="mt-2 h-1 w-24 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 dark:from-cyan-400 dark:to-purple-400" />
      </motion.div>

      <div className="relative pl-8 md:pl-12">
        <div className="absolute bottom-0 left-0 top-0 w-[2px] rounded-full bg-gradient-to-b from-cyan-400/60 via-purple-400/60 to-transparent">
          <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
          <div className="absolute bottom-0 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-purple-400 shadow-[0_0_10px_#c084fc]" />
        </div>

        {experiences.map((exp) => (
          <motion.div key={exp.id} className="relative mb-10 last:mb-0" variants={itemVariants}>
            <div className="absolute -left-8 top-6 h-4 w-4 rounded-full border-2 border-cyan-400 bg-white shadow-[0_0_8px_#22d3ee] dark:bg-slate-900 md:-left-12" />

            <motion.div
              className="rounded-3xl border border-slate-200/80 bg-white/80 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-cyan-400/30 dark:border-slate-800/70 dark:bg-slate-900/80"
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 30px -10px rgba(0,255,255,0.15)",
              }}
            >
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-2">
                  <HiOutlineBriefcase className="text-xl text-cyan-400" />
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{exp.role}</h3>
                    <p className="text-slate-700 dark:text-slate-300">{exp.company}</p>
                  </div>
                </div>
                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 font-mono text-sm text-cyan-600 dark:text-cyan-300">
                  {exp.duration}
                </span>
              </div>

              <ul className="mt-4 space-y-2">
                {exp.bullets.map((point, i) => (
                  <li key={i} className="flex gap-2 text-slate-700 dark:text-slate-300">
                    <GoDotFill className="mt-1.5 shrink-0 text-xs text-purple-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Certificate Download Button */}
              {exp.certificate && (
                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <a
                    href={exp.certificate}
                    download
                    className="inline-flex items-center gap-2 text-sm text-cyan-600 dark:text-cyan-300 hover:text-cyan-500 dark:hover:text-cyan-200 transition-colors"
                  >
                    <HiDownload className="text-base" />
                    Download Certificate
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  </SectionWrapper>
);

export default Experience;