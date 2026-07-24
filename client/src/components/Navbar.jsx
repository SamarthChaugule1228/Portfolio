import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiHome,
  HiUser,
  HiAcademicCap,
  HiBriefcase,
  HiCode,
  HiLightningBolt,
  HiMail,
  HiMenuAlt3,
  HiX,
  HiDownload,
} from "react-icons/hi";
import { FaTrophy } from "react-icons/fa";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { id: "home", label: "Home", icon: <HiHome /> },
  { id: "about", label: "About", icon: <HiUser /> },
  { id: "education", label: "Education", icon: <HiAcademicCap /> },
  { id: "experience", label: "Experience", icon: <HiBriefcase /> },
  { id: "projects", label: "Projects", icon: <HiCode /> },
  { id: "skills", label: "Skills", icon: <HiLightningBolt /> },
  { id: "achievements", label: "Achievements", icon: <FaTrophy /> },
  { id: "contact", label: "Contact", icon: <HiMail /> },
];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      let current = "home";
      navItems.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom > 120) {
            current = id;
          }
        }
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-cyan-400/10 shadow-lg dark:shadow-cyan-500/5 shadow-slate-200"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-8 h-16">
        {/* Logo */}
        <motion.a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNav("home");
          }}
          className="text-2xl font-bold tracking-tight"
          whileHover={{ scale: 1.05 }}
        >
          <span className="bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 dark:from-cyan-300 dark:via-purple-300 dark:to-pink-300 bg-clip-text text-transparent">
            &lt;Samarth /&gt;
          </span>
        </motion.a>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map(({ id, label, icon }) => (
            <motion.a
              key={id}
              href={`#${id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNav(id);
              }}
              className={`relative px-4 py-2 text-sm font-medium rounded-full flex items-center gap-2 transition-colors ${
                activeSection === id
                  ? "text-cyan-600 dark:text-cyan-300"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
              whileHover={{ scale: 1.05 }}
            >
              {activeSection === id && (
                <motion.span
                  layoutId="activeNav"
                  className="absolute inset-0 bg-cyan-50 dark:bg-cyan-400/10 border border-cyan-200 dark:border-cyan-400/30 rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="text-lg">{icon}</span>
              {label}
            </motion.a>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {/* Download Resume Button */}
          <motion.a
            href="/resume.pdf"
            download="Samarth_Chaugule_Resume.pdf"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-400/30 text-cyan-600 dark:text-cyan-400 hover:bg-cyan-100 dark:hover:bg-cyan-500/20 hover:border-cyan-400/60 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Download Resume"
          >
            <HiDownload className="text-base" />
            <span>Resume</span>
          </motion.a>

          <ThemeToggle />
          <button
            className="md:hidden p-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <HiX className="text-2xl" /> : <HiMenuAlt3 className="text-2xl" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-t border-slate-200 dark:border-cyan-400/10 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navItems.map(({ id, label, icon }) => (
                <motion.a
                  key={id}
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(id);
                  }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    activeSection === id
                      ? "bg-cyan-50 dark:bg-cyan-400/10 text-cyan-600 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-400/30"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="text-lg">{icon}</span>
                  {label}
                </motion.a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;