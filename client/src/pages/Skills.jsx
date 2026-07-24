import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";
import { HiCode, HiChip, HiDatabase, HiCog } from "react-icons/hi";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const skillsData = [
  {
    title: "Programming & Web",
    icon: <HiCode className="text-2xl text-cyan-400" />,
    skills: [
      "Python", "Java", "JavaScript", "SQL", "React.js", "Node.js",
      "Express.js", "FastAPI", "HTML", "CSS", "Bootstrap",
    ],
  },
  {
    title: "AI & Data",
    icon: <HiChip className="text-2xl text-purple-400" />,
    skills: [
      "LLMs", "RAG", "LangGraph", "Prompt Engineering",
      "Semantic Search", "Vector Embeddings",
    ],
  },
  {
    title: "Databases",
    icon: <HiDatabase className="text-2xl text-emerald-400" />,
    skills: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "Pinecone", "Redis"],
  },
  {
    title: "Tools & Practices",
    icon: <HiCog className="text-2xl text-amber-400" />,
    skills: [
      "Git", "GitHub", "GitLab", "REST APIs", "Agile",
      "Postman", "VS Code", "Power BI",
    ],
  },
];

const Skills = () => (
  <SectionWrapper id="skills">
    <motion.div
      className="py-24 max-w-5xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {/* Heading */}
      <motion.div variants={cardVariants} className="mb-14">
        <h2 className="text-4xl md:text-5xl font-extrabold inline-block">
          <span className="bg-gradient-to-r from-cyan-500 to-purple-500 bg-clip-text text-transparent dark:from-cyan-300 dark:to-purple-300">
            Skills
          </span>
        </h2>
        <div className="mt-2 h-1 w-24 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 dark:from-cyan-400 dark:to-purple-400" />
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2">
        {skillsData.map((category, idx) => (
          <motion.div
            key={idx}
            variants={cardVariants}
            className="rounded-3xl border border-slate-200/80 bg-white/80 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-cyan-400/30 dark:border-slate-800/70 dark:bg-slate-900/80"
            whileHover={{
              scale: 1.02,
              boxShadow: "0 0 25px -5px rgba(0,255,255,0.15)",
            }}
          >
            <div className="flex items-center gap-3 mb-5">
              {category.icon}
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{category.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, i) => (
                <motion.span
                  key={skill}
                  className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs text-slate-700 transition-all duration-300 hover:border-cyan-400/50 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-cyan-300"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                  whileHover={{ scale: 1.1, borderColor: "#22d3ee" }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  </SectionWrapper>
);

export default Skills;