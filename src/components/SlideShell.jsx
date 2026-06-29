import { motion, useReducedMotion } from "motion/react";
import DotGrid from "./DotGrid.jsx";

function SlideShell({ eyebrow, title, children, className = "" }) {
  const reducedMotion = useReducedMotion();
  const item = {
    hidden: reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section
      className={`relative flex h-screen w-screen overflow-hidden bg-[var(--bg)] px-6 pb-16 pt-24 text-[var(--ink)] antialiased selection:bg-[var(--select)] selection:text-[var(--green-deep)] sm:px-8 lg:px-10 ${className}`}
    >
      <DotGrid />
      <motion.div
        className="relative z-[1] mx-auto flex h-full w-full max-w-7xl flex-col justify-center"
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: {
            transition: reducedMotion ? { duration: 0 } : { staggerChildren: 0.08 },
          },
        }}
      >
        <motion.p
          variants={item}
          transition={reducedMotion ? { duration: 0 } : { duration: 0.42 }}
          className="mb-5 text-[14px] font-semibold uppercase tracking-[0.18em] text-[var(--green-accent)]"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          variants={item}
          transition={reducedMotion ? { duration: 0 } : { duration: 0.42 }}
          className="deck-title whitespace-pre-line"
        >
          {title}
        </motion.h1>
        <motion.div
          variants={item}
          transition={reducedMotion ? { duration: 0 } : { duration: 0.42 }}
          className="mt-8 lg:mt-9"
        >
          {children}
        </motion.div>
      </motion.div>
    </section>
  );
}

export default SlideShell;
