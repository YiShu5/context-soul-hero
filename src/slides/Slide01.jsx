import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { Check, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260601_110537_3a579fa0-7bbc-4d94-9d25-0e816c7840f5.mp4";

const contextOptions = [
  {
    label: "记忆",
    note: "发生过的事，变成判断世界的底稿。",
  },
  {
    label: "关系",
    note: "你被谁理解，也被谁重新定义。",
  },
  {
    label: "环境",
    note: "空间、工具、规则，持续塑造行动半径。",
  },
  {
    label: "选择",
    note: "每一次取舍，都在给灵魂写版本号。",
  },
];

function useTypewriter(text, speed = 38, startDelay = 600, instant = false) {
  const [displayed, setDisplayed] = useState(instant ? text : "");
  const [done, setDone] = useState(instant);

  useEffect(() => {
    if (instant) {
      setDisplayed(text);
      setDone(true);
      return undefined;
    }

    setDisplayed("");
    setDone(false);

    let index = 0;
    let intervalId;
    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        index += 1;
        setDisplayed(text.slice(0, index));

        if (index >= text.length) {
          window.clearInterval(intervalId);
          setDone(true);
        }
      }, speed);
    }, startDelay);

    return () => {
      window.clearTimeout(timeoutId);
      window.clearInterval(intervalId);
    };
  }, [instant, text, speed, startDelay]);

  return { displayed, done };
}

function BackgroundVideo() {
  const videoRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 38, damping: 26, mass: 1.4 });
  const smoothY = useSpring(pointerY, { stiffness: 34, damping: 28, mass: 1.5 });

  useEffect(() => {
    if (reducedMotion) return undefined;

    const handleMouseMove = (event) => {
      if (window.innerWidth < 1024) {
        pointerX.set(0);
        pointerY.set(0);
        return;
      }

      const normalizedX = event.clientX / window.innerWidth - 0.5;
      const normalizedY = event.clientY / window.innerHeight - 0.5;
      pointerX.set(normalizedX * -54);
      pointerY.set(normalizedY * -28);
    };

    const resetDrift = () => {
      pointerX.set(0);
      pointerY.set(0);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", resetDrift);
    window.addEventListener("resize", resetDrift);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", resetDrift);
      window.removeEventListener("resize", resetDrift);
    };
  }, [pointerX, pointerY, reducedMotion]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    const syncPlayback = () => {
      if (reducedMotion) {
        video.pause();
        video.currentTime = 0.8;
        return;
      }

      video.autoplay = true;
      video.playbackRate = window.innerWidth >= 1024 ? 0.58 : 0.78;
      video.play().catch(() => undefined);
    };

    syncPlayback();
    window.addEventListener("resize", syncPlayback);

    return () => window.removeEventListener("resize", syncPlayback);
  }, [reducedMotion]);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-neutral-50">
      <motion.div
        className="absolute -inset-6 will-change-transform sm:-inset-8 lg:-inset-12"
        style={reducedMotion ? undefined : { x: smoothX, y: smoothY }}
      >
        <div className="context-video-drift h-full w-full">
          <video
            ref={videoRef}
            autoPlay={!reducedMotion}
            muted
            loop
            playsInline
            preload="auto"
            className="h-full w-full object-cover object-right lg:object-right-bottom"
          >
            <source src={VIDEO_URL} type="video/mp4" />
          </video>
        </div>
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,.98)_0%,rgba(255,255,255,.88)_38%,rgba(255,255,255,.34)_66%,rgba(255,255,255,0)_100%)]" />
      <div className="absolute inset-0 opacity-[0.08] [background-image:radial-gradient(#1c2e1e_1px,transparent_1px)] [background-size:18px_18px]" />
    </div>
  );
}

function ContextPill({ option, active, onClick }) {
  return (
    <motion.button
      type="button"
      layout
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`group flex min-h-14 items-center gap-3 rounded-full px-5 py-3 text-left text-[18px] font-medium transition-colors ${
        active
          ? "bg-[var(--green-deep)] text-white shadow-md shadow-emerald-950/5"
          : "border border-[var(--line)] bg-white text-[var(--green-deep)] hover:bg-[var(--hover)]"
      }`}
    >
      <span>{option.label}</span>
      <AnimatePresence initial={false}>
        {active ? (
          <motion.span
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[var(--green-deep)]"
          >
            <Check size={15} strokeWidth={3} />
          </motion.span>
        ) : null}
      </AnimatePresence>
    </motion.button>
  );
}

function Slide01() {
  const reducedMotion = useReducedMotion();
  const { displayed, done } = useTypewriter(
    "一个人的灵魂 =\n他所有 context 的总和",
    42,
    500,
    reducedMotion,
  );
  const [selectedContexts, setSelectedContexts] = useState(["记忆", "关系"]);

  const selectedNotes = useMemo(
    () => contextOptions.filter((item) => selectedContexts.includes(item.label)),
    [selectedContexts],
  );

  const toggleContext = (label) => {
    setSelectedContexts((current) =>
      current.includes(label) ? current.filter((item) => item !== label) : [...current, label],
    );
  };

  const motionProps = reducedMotion
    ? { initial: false, animate: { opacity: 1, y: 0 }, transition: { duration: 0 } }
    : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } };

  return (
    <section className="relative h-screen w-screen overflow-hidden bg-white text-[var(--ink)] antialiased selection:bg-[var(--select)] selection:text-[var(--green-deep)]">
      <BackgroundVideo />

      <main className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col justify-center px-6 pb-16 pt-24 sm:px-8 lg:px-10">
        <div className="max-w-4xl">
          <motion.div {...motionProps} transition={{ duration: reducedMotion ? 0 : 0.6 }} className="mb-8">
            <p className="mb-5 text-[14px] font-semibold uppercase tracking-[0.18em] text-[var(--green-accent)]">
              Personal report / Context thesis
            </p>
            <h1 className="deck-title w-full select-none whitespace-pre-wrap">
              {displayed}
              {!done ? (
                <span className="ml-[2px] inline-block h-[1.1em] w-[2px] animate-blink bg-black align-middle" />
              ) : null}
            </h1>
          </motion.div>

          <motion.div
            {...motionProps}
            transition={{ delay: reducedMotion ? 0 : 0.1, duration: reducedMotion ? 0 : 0.6 }}
          >
            <p className="deck-body mb-10 max-w-2xl">
              这次汇报先不从结论开始，而是从一个底层判断开始：
              <br className="hidden sm:block" />
              人不是孤立的标签，人是被持续写入、调用和重组的 context。
            </p>
          </motion.div>

          <motion.section
            {...motionProps}
            transition={{ delay: reducedMotion ? 0 : 0.2, duration: reducedMotion ? 0 : 0.6 }}
            aria-labelledby="context-title"
            className="max-w-3xl"
          >
            <div className="mb-6">
              <h2 id="context-title" className="mb-2 text-[26px] font-medium text-[var(--ink)]">
                Which contexts shape the soul?
              </h2>
              <p className="text-[18px] text-[var(--green-soft)]">点选你想先展开的汇报线索。</p>
            </div>

            <div className="mb-5 flex flex-wrap gap-3">
              {contextOptions.map((option) => (
                <ContextPill
                  key={option.label}
                  option={option}
                  active={selectedContexts.includes(option.label)}
                  onClick={() => toggleContext(option.label)}
                />
              ))}
            </div>

            <AnimatePresence mode="wait">
              {selectedNotes.length === 0 ? (
                <motion.p
                  key="empty"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 0.5, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="text-[18px] italic text-[var(--green-deep)]"
                >
                  Please click to select contexts above.
                </motion.p>
              ) : (
                <motion.div
                  key={selectedContexts.join("-")}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, height: 0, y: 8 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0, y: -8 }}
                  transition={{ type: "spring", stiffness: 190, damping: 24 }}
                  className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--card)] px-5 py-4"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="mb-3 text-[14px] font-semibold uppercase tracking-[0.14em] text-[var(--green-accent)]">
                        Ready to unpack
                      </p>
                      <div className="grid gap-2">
                        {selectedNotes.map((item) => (
                          <p key={item.label} className="text-[18px] leading-relaxed text-[var(--green-oncard)]">
                            <span className="font-semibold text-black">{item.label}</span>
                            <span className="mx-2 text-[var(--green-faint)]">/</span>
                            {item.note}
                          </p>
                        ))}
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-2 text-[14px] font-bold uppercase tracking-[0.14em] text-[var(--green-accent)]">
                      Start summary
                      <ChevronRight size={16} strokeWidth={2.5} />
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>
        </div>
      </main>
    </section>
  );
}

export default Slide01;
