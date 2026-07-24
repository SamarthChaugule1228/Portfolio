import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2 },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const About = () => (
  <SectionWrapper id="about">
    <motion.div
      className="py-24 max-w-4xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.div variants={childVariants} className="mb-10">
        <h2 className="text-4xl md:text-5xl font-extrabold inline-block">
          <span className="bg-gradient-to-r from-cyan-500 to-purple-500 dark:from-cyan-300 dark:to-purple-300 bg-clip-text text-transparent">
            About Me
          </span>
        </h2>
        <div className="mt-2 h-1 w-24 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full" />
      </motion.div>

      <motion.p
        className="text-lg md:text-xl text-slate-700 dark:text-slate-300 leading-8 border-l-2 border-cyan-500/60 dark:border-cyan-400/60 pl-6"
        variants={childVariants}
      >
        I am currently pursuing a Bachelor of Engineering in Information Technology at SCTR's Pune Institute of Computer Technology. I have experience in full-stack development, AI-driven applications, and Android app development, and I enjoy building scalable systems with a strong focus on user experience.
      </motion.p>

      <motion.div
        className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-6"
        variants={childVariants}
      >
        {[
          { label: "Years Coding", value: "3+" },
          { label: "Projects Built", value: "15+" },
          { label: "Technologies", value: "20+" },
        ].map((stat) => (
          <motion.div
            key={stat.label}
            className="bg-slate-100 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 rounded-xl p-5 text-center hover:border-cyan-400/30 dark:hover:border-cyan-400/30 transition-colors"
            whileHover={{ scale: 1.05, borderColor: "rgba(0, 255, 255, 0.4)" }}
          >
            <span className="block text-3xl font-bold text-cyan-600 dark:text-cyan-300">
              {stat.value}
            </span>
            <span className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</span>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  </SectionWrapper>
);

export default About;