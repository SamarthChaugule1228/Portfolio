import { useState } from "react";
import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";
import api from "../utils/api";
import { HiPaperAirplane, HiMail, HiUser, HiAnnotation } from "react-icons/hi";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      await api.post("/api/messages", form);
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <SectionWrapper id="contact">
      <motion.div
        className="py-24 max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {/* Heading */}
        <motion.div variants={itemVariants} className="mb-14 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold inline-block">
            <span className="bg-gradient-to-r from-cyan-500 to-purple-500 dark:from-cyan-300 dark:to-purple-300 bg-clip-text text-transparent">
              Contact
            </span>
          </h2>
          <div className="mt-2 h-1 w-24 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full mx-auto" />
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          className="grid gap-6 max-w-2xl mx-auto"
          variants={containerVariants}
        >
          {/* Name */}
          <motion.div variants={itemVariants} className="relative">
            <HiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-cyan-400 text-lg" />
            <motion.input
              whileFocus={{ borderColor: "#22d3ee", boxShadow: "0 0 0 3px rgba(0,255,255,0.15)" }}
              className="w-full rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/80 backdrop-blur-sm py-3 pl-12 pr-4 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 transition-all duration-300 focus:outline-none"
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </motion.div>

          {/* Email */}
          <motion.div variants={itemVariants} className="relative">
            <HiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-cyan-400 text-lg" />
            <motion.input
              whileFocus={{ borderColor: "#22d3ee", boxShadow: "0 0 0 3px rgba(0,255,255,0.15)" }}
              className="w-full rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/80 backdrop-blur-sm py-3 pl-12 pr-4 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 transition-all duration-300 focus:outline-none"
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </motion.div>

          {/* Subject */}
          <motion.div variants={itemVariants} className="relative">
            <HiAnnotation className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-cyan-400 text-lg" />
            <motion.input
              whileFocus={{ borderColor: "#22d3ee", boxShadow: "0 0 0 3px rgba(0,255,255,0.15)" }}
              className="w-full rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/80 backdrop-blur-sm py-3 pl-12 pr-4 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 transition-all duration-300 focus:outline-none"
              type="text"
              name="subject"
              placeholder="Subject"
              value={form.subject}
              onChange={handleChange}
            />
          </motion.div>

          {/* Message */}
          <motion.div variants={itemVariants}>
            <motion.textarea
              whileFocus={{ borderColor: "#22d3ee", boxShadow: "0 0 0 3px rgba(0,255,255,0.15)" }}
              className="w-full rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/80 backdrop-blur-sm py-3 px-4 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 transition-all duration-300 focus:outline-none"
              name="message"
              rows="6"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              required
            />
          </motion.div>

          {/* Submit Button */}
          <motion.div variants={itemVariants} className="pt-2">
            <motion.button
              type="submit"
              className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full overflow-hidden w-full sm:w-auto justify-center"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="absolute inset-[2px] rounded-full bg-white dark:bg-slate-950/90" />
              <span className="relative text-cyan-600 dark:text-cyan-300 group-hover:text-white transition-colors font-semibold flex items-center gap-2">
                <HiPaperAirplane className="text-lg" />
                Send Message
              </span>
            </motion.button>
          </motion.div>

          {/* Status Message */}
          {status && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`text-center text-sm font-medium ${
                status === "success"
                  ? "text-emerald-500 dark:text-emerald-400"
                  : status === "error"
                  ? "text-red-500 dark:text-red-400"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              {status === "sending" && "Sending..."}
              {status === "success" && "Message sent successfully! 🎉"}
              {status === "error" && "Failed to send. Please try again."}
            </motion.p>
          )}
        </motion.form>
      </motion.div>
    </SectionWrapper>
  );
};

export default Contact;