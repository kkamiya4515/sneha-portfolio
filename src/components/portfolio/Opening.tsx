import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Opening() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("intro-seen") || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    sessionStorage.setItem("intro-seen", "1");
    setShow(true);
    const t = setTimeout(() => setShow(false), 1800);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-navy text-navy-foreground"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
          <svg width="96" height="96" viewBox="0 0 96 96" className="text-accent">
            <motion.circle cx="48" cy="48" r="46" fill="none" stroke="currentColor" strokeWidth="1" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7 }} />
            <motion.text x="48" y="57" textAnchor="middle" fontFamily="Playfair Display, serif" fontSize="28" fill="currentColor" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>SM</motion.text>
          </svg>
          <motion.p className="mt-8 font-display text-xl tracking-[0.4em]" initial={{ opacity: 0, letterSpacing: "0.2em" }} animate={{ opacity: 1, letterSpacing: "0.4em" }} transition={{ delay: 0.6, duration: 0.6 }}>SNEHA MALHOTRA</motion.p>
          <motion.p className="mt-3 text-[0.65rem] tracking-[0.3em] text-accent" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85 }}>FINANCE · BUSINESS · ENTREPRENEURSHIP</motion.p>
          <motion.span className="mt-8 h-px w-40 origin-left bg-accent" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.9, duration: 0.8 }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
