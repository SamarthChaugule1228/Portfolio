const SectionWrapper = ({ id, children }) => (
  <section id={id} className="mx-auto max-w-6xl rounded-[2rem] border border-slate-200/80 bg-white/80 p-8 shadow-[0_20px_70px_rgba(15,23,42,0.08)] backdrop-blur-xl dark:border-cyan-400/10 dark:bg-slate-950/85 dark:shadow-glow">
    {children}
  </section>
);

export default SectionWrapper;
