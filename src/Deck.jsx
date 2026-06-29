import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import BrandMark from "./components/BrandMark.jsx";
import Slide01 from "./slides/Slide01.jsx";
import Slide02 from "./slides/Slide02.jsx";
import Slide03 from "./slides/Slide03.jsx";
import Slide04 from "./slides/Slide04.jsx";
import Slide05 from "./slides/Slide05.jsx";
import Slide06 from "./slides/Slide06.jsx";
import Slide07 from "./slides/Slide07.jsx";
import Slide08 from "./slides/Slide08.jsx";
import Slide09 from "./slides/Slide09.jsx";
import Slide10 from "./slides/Slide10.jsx";
import Slide11 from "./slides/Slide11.jsx";

const slides = [
  Slide01,
  Slide02,
  Slide03,
  Slide04,
  Slide05,
  Slide06,
  Slide07,
  Slide08,
  Slide09,
  Slide10,
  Slide11,
];

function parseHash() {
  if (typeof window === "undefined") return 0;

  const value = Number.parseInt(window.location.hash.replace("#", ""), 10);
  if (Number.isNaN(value)) return 0;
  return Math.min(Math.max(value - 1, 0), slides.length - 1);
}

function pad(value) {
  return String(value).padStart(2, "0");
}

function Deck() {
  const [current, setCurrent] = useState(parseHash);
  const reducedMotion = useReducedMotion();
  const Slide = slides[current];
  const maxIndex = slides.length - 1;

  const goTo = useCallback(
    (index) => {
      setCurrent(Math.min(Math.max(index, 0), maxIndex));
    },
    [maxIndex],
  );

  const goNext = useCallback(() => goTo(current + 1), [current, goTo]);
  const goPrevious = useCallback(() => goTo(current - 1), [current, goTo]);

  useEffect(() => {
    const nextHash = `#${current + 1}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, "", nextHash);
    }
  }, [current]);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrent(parseHash());
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      const target = event.target;
      const isEditable =
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
      const isButtonLike =
        target instanceof HTMLElement && ["BUTTON", "A"].includes(target.tagName);

      if (isEditable) return;
      if (isButtonLike && event.key === " ") return;

      if (["ArrowRight", "PageDown", " "].includes(event.key)) {
        event.preventDefault();
        goNext();
      }

      if (["ArrowLeft", "PageUp"].includes(event.key)) {
        event.preventDefault();
        goPrevious();
      }

      if (event.key === "Home") {
        event.preventDefault();
        goTo(0);
      }

      if (event.key === "End") {
        event.preventDefault();
        goTo(maxIndex);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrevious, goTo, maxIndex]);

  const transition = useMemo(
    () => (reducedMotion ? { duration: 0 } : { duration: 0.4, ease: [0.22, 1, 0.36, 1] }),
    [reducedMotion],
  );

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[var(--bg)] font-sans text-[var(--ink)]">
      <div className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-4 sm:px-8 sm:py-5">
        <BrandMark className="select-none" />
        <div className="select-none text-[18px] font-medium tabular-nums text-[var(--green-soft)] sm:text-[21px]">
          {pad(current + 1)} / {pad(slides.length)}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={current}
          className="absolute inset-0"
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0, y: 0 } : { opacity: 0, y: -8 }}
          transition={transition}
        >
          <Slide />
        </motion.div>
      </AnimatePresence>

      <div className="fixed bottom-0 left-0 z-30 h-[3px] w-full bg-[var(--line)]">
        <motion.div
          className="h-full bg-[var(--green-deep)]"
          animate={{ width: `${((current + 1) / slides.length) * 100}%` }}
          transition={transition}
        />
      </div>

      <div className="fixed bottom-6 right-6 z-30 flex gap-2 sm:bottom-8 sm:right-8">
        <button
          type="button"
          aria-label="Previous slide"
          disabled={current === 0}
          onClick={goPrevious}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--line)] bg-white/80 text-[var(--green-deep)] shadow-sm backdrop-blur transition hover:bg-[var(--hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--green-deep)] disabled:pointer-events-none disabled:opacity-35"
        >
          <ChevronLeft size={24} strokeWidth={2.2} />
        </button>
        <button
          type="button"
          aria-label="Next slide"
          disabled={current === maxIndex}
          onClick={goNext}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--line)] bg-white/80 text-[var(--green-deep)] shadow-sm backdrop-blur transition hover:bg-[var(--hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--green-deep)] disabled:pointer-events-none disabled:opacity-35"
        >
          <ChevronRight size={24} strokeWidth={2.2} />
        </button>
      </div>
    </div>
  );
}

export default Deck;
