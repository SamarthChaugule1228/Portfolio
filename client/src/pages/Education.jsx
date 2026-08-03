import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";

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

const educationData = [
  {
    id: 1,
    institution: "SCTR's Pune Institute of Computer Technology",
    degree: "Bachelor of Engineering in Information Technology",
    duration: "2024 — 2027",
    result: "CGPA: 9.11",
  },
  {
    id: 2,
    institution: "Shivaji Polytechnic College, Sangola",
    degree: "Diploma in Computer Engineering",
    duration: "2021 — 2024",
    result: "Percentage: 94.63%",
  },
  {
    id: 3,
    institution: "Vidya Mandir High School, Laxmi Dahiwadi",
    degree: "Secondary School Certificate (SSC)",
    duration: "2020 — 2021",
    result: "Percentage: 82.00%",
  },
];

const Education = () => (
  <SectionWrapper id="education">
    <motion.div
      className="py-24 max-w-4xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {/* Section heading */}
      <motion.div variants={itemVariants} className="mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold inline-block">
          <span className="bg-gradient-to-r from-cyan-500 to-purple-500 bg-clip-text text-transparent dark:from-cyan-300 dark:to-purple-300">
            Education
          </span>
        </h2>
        <div className="mt-2 h-1 w-24 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 dark:from-cyan-400 dark:to-purple-400" />
      </motion.div>

      {/* Timeline container */}
      <div className="relative pl-8 md:pl-12">
        {/* Vertical glowing line */}
        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-400/60 via-purple-400/60 to-transparent rounded-full">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-purple-400 shadow-[0_0_10px_#c084fc]" />
        </div>

        {/* Education entries */}
        {educationData.map((entry, index) => (
          <motion.div
            key={entry.id}
            className="relative mb-10 last:mb-0"
            variants={itemVariants}
          >
            {/* Dot on the line */}
            <div className="absolute -left-8 md:-left-12 top-6 h-4 w-4 rounded-full border-2 border-cyan-400 bg-white shadow-[0_0_8px_#22d3ee] dark:bg-slate-900" />

            {/* Card */}
            <motion.div
              className="rounded-3xl border border-slate-200/80 bg-white/80 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-cyan-400/30 dark:border-slate-800/70 dark:bg-slate-900/80"
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 30px -10px rgba(0,255,255,0.15)",
              }}
            >
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                    {entry.institution}
                  </h3>
                  <p className="text-slate-700 dark:text-slate-300">{entry.degree}</p>
                </div>
                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 font-mono text-sm text-cyan-600 dark:text-cyan-300">
                  {entry.duration}
                </span>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <span className="text-sm font-semibold text-purple-300">●</span>
                <p className="text-slate-700 dark:text-slate-300">{entry.result}</p>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  </SectionWrapper>
);

export default Education;