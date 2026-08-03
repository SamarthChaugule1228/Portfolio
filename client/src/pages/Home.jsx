import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";
import profilePhoto from "../assets/profile.png";
import { HiArrowRight } from "react-icons/hi";
import { FiGithub } from "react-icons/fi";
import { FaLinkedinIn } from "react-icons/fa";
import { SiLeetcode, SiGeeksforgeeks, SiHackerrank } from "react-icons/si";

const Home = () => {
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.2, delayChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const imageVariants = {
    animate: {
      y: [0, -10, 0],
      transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
    },
  };

  return (
    <SectionWrapper id="home">
      <motion.div
        className="grid gap-10 lg:grid-cols-[1.5fr_1fr] items-center min-h-[80vh]"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Left Content */}
        <div className="space-y-8">
          {/* Animated Heading */}
          <motion.h1 className="text-6xl font-extrabold md:text-7xl" variants={itemVariants}>
            <span className="bg-gradient-to-r from-cyan-300 via-purple-300 to-pink-300 dark:from-cyan-300 dark:via-purple-300 dark:to-pink-300 bg-clip-text text-transparent">
              Samarth Chaugule
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.div variants={itemVariants}>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 font-light border-l-2 border-cyan-500 dark:border-cyan-400 pl-4">
              IT Student @ PICT • Full‑Stack Developer • AI Enthusiast
            </p>
          </motion.div>

          {/* Bio */}
          <motion.p
            className="max-w-2xl text-lg leading-8 text-slate-700 dark:text-slate-300"
            variants={itemVariants}
          >
            I am an Information Technology student at PICT building AI-enabled
            full-stack systems, Android applications, and polished portfolio
            experiences with a dark, futuristic aesthetic.
          </motion.p>

          {/* Buttons Row 1 – GitHub & Contact */}
          <motion.div className="flex flex-wrap gap-4 pt-2" variants={itemVariants}>
            {/* GitHub Button */}
            <motion.a
              href="https://github.com/SamarthChaugule1228"
              target="_blank"
              rel="noreferrer"
              className="group relative inline-flex items-center gap-3 px-6 py-3 rounded-full overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md" />
              <span className="absolute inset-0 rounded-full border-2 border-transparent bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-border -z-10" />
              <span className="absolute inset-[2px] rounded-full bg-white dark:bg-slate-950/90 z-[-5]" />
              <FiGithub className="text-xl text-cyan-600 dark:text-cyan-300 group-hover:text-cyan-500 dark:group-hover:text-cyan-200 transition" />
              <span className="text-slate-700 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-white transition">
                GitHub
              </span>
              <HiArrowRight className="text-sm opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-cyan-600 dark:text-cyan-300" />
            </motion.a>

            {/* Contact Button */}
            <motion.a
              href="#contact"
              className="group relative inline-flex items-center gap-3 px-7 py-3 rounded-full overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="absolute inset-[2px] rounded-full bg-white dark:bg-slate-950/90 z-[-5]" />
              <span className="relative text-slate-700 dark:text-slate-200 group-hover:text-white transition">
                Contact Me
              </span>
              <HiArrowRight className="relative text-sm opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-cyan-600 dark:text-cyan-300" />
            </motion.a>
          </motion.div>

          {/* Buttons Row 2 – Profiles */}
          <motion.div className="flex flex-wrap gap-3" variants={itemVariants}>
            {/* LinkedIn */}
            <motion.a
              href="https://www.linkedin.com/in/samarth-chaugule-1a41b7228/"
              target="_blank"
              rel="noreferrer"
              className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full overflow-hidden border border-blue-400/30 bg-blue-500/10 text-blue-400 hover:text-white hover:bg-blue-500/30 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <FaLinkedinIn className="text-lg" />
              <span className="text-sm font-medium">LinkedIn</span>
            </motion.a>

            {/* LeetCode */}
            <motion.a
              href="https://leetcode.com/u/SamarthChaugule12/"
              target="_blank"
              rel="noreferrer"
              className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full overflow-hidden border border-amber-400/30 bg-amber-500/10 text-amber-400 hover:text-white hover:bg-amber-500/30 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <SiLeetcode className="text-lg" />
              <span className="text-sm font-medium">LeetCode</span>
            </motion.a>

            {/* GeeksforGeeks */}
            <motion.a
              href="https://www.geeksforgeeks.org/profile/thesam12"
              target="_blank"
              rel="noreferrer"
              className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full overflow-hidden border border-green-400/30 bg-green-500/10 text-green-400 hover:text-white hover:bg-green-500/30 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <SiGeeksforgeeks className="text-lg" />
              <span className="text-sm font-medium">GeeksforGeeks</span>
            </motion.a>

            {/* HackerRank */}
            <motion.a
              href="https://www.hackerrank.com/profile/thesam12"
              target="_blank"
              rel="noreferrer"
              className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full overflow-hidden border border-emerald-400/30 bg-emerald-500/10 text-emerald-400 hover:text-white hover:bg-emerald-500/30 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <SiHackerrank className="text-lg" />
              <span className="text-sm font-medium">HackerRank</span>
            </motion.a>
          </motion.div>
        </div>

        {/* Right Image */}
        <motion.div className="mx-auto max-w-[320px] w-full" variants={itemVariants}>
          <motion.div
            className="relative overflow-hidden rounded-[2rem] border-2 border-cyan-400/20 bg-white dark:bg-slate-900/80 backdrop-blur-sm shadow-[0_0_40px_-10px_rgba(0,255,255,0.3)]"
            variants={imageVariants}
            animate="animate"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400/10 via-transparent to-purple-400/10 pointer-events-none z-10" />
            <img
              src={profilePhoto}
              alt="Samarth Chaugule"
              className="h-full w-full object-cover scale-105 hover:scale-110 transition-transform duration-500"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </SectionWrapper>
  );
};

export default Home;