import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";
import { HiAcademicCap, HiBadgeCheck } from "react-icons/hi";
import { FaTrophy } from "react-icons/fa";
import { GoStarFill } from "react-icons/go";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const achievementsData = [
  {
    title: "Academic & Performance",
    icon: <HiAcademicCap className="text-3xl text-cyan-400" />,
    items: [
      "Secured 298th rank among 50,000+ diploma candidates in the Direct Second Year Engineering admission process.",
      "Solved 500+ DSA problems across LeetCode and GeeksforGeeks.",
      "Earned a 5-Star MySQL badge on HackerRank.",
      "Scored 100/100 in Python Programming during Diploma in Computer Engineering.",
    ],
  },
  {
    title: "Certifications",
    icon: <HiBadgeCheck className="text-3xl text-purple-400" />,
    items: [
      "DSA with Java – Apna College (Shradha Khapra), 2025.",
      "Covered arrays, strings, recursion, trees, and dynamic programming fundamentals.",
    ],
  },
];

const Achievements = () => (
  <SectionWrapper id="achievements">
    <motion.div
      className="py-24 max-w-5xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {/* Heading */}
      <motion.div variants={itemVariants} className="mb-14">
        <h2 className="text-4xl md:text-5xl font-extrabold inline-block">
          <span className="bg-gradient-to-r from-cyan-500 to-purple-500 bg-clip-text text-transparent dark:from-cyan-300 dark:to-purple-300">
            Achievements
          </span>
        </h2>
        <div className="mt-2 h-1 w-24 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 dark:from-cyan-400 dark:to-purple-400" />
      </motion.div>

      <div className="grid gap-8 md:grid-cols-2">
        {achievementsData.map((card, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            className="rounded-3xl border border-slate-200/80 bg-white/80 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-cyan-400/30 dark:border-slate-800/70 dark:bg-slate-900/80"
            whileHover={{
              scale: 1.02,
              boxShadow: "0 0 25px -5px rgba(0,255,255,0.15)",
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              {card.icon}
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{card.title}</h3>
            </div>
            <ul className="space-y-3">
              {card.items.map((item, i) => (
                <motion.li
                  key={i}
                  className="flex gap-3 text-slate-700 dark:text-slate-300"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                >
                  <span className="mt-1 text-cyan-400 shrink-0">
                    <GoStarFill />
                  </span>
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </motion.div>
  </SectionWrapper>
);

export default Achievements;