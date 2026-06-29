import { motion, useReducedMotion } from "motion/react";
import SlideShell from "../components/SlideShell.jsx";

const abilities = [
  ["ACCEPT 人机接管", 4.4, "护城河", "strong"],
  ["AVATAR 分身构建", 3.8, "首因·音色惊艳", "strong"],
  ["VOICE 实时语音", 3.8, "流畅·识别一般", "mid"],
  ["MEM 记忆飞轮", 3.6, "机制好·学得慢", "mid"],
  ["AUTO 自动代社交", 3.0, "核心却最弱", "weak"],
  ["MATCH 智能匹配", 2.7, "冷启动仅 2.0", "weak"],
];

function colorClass(group) {
  if (group === "strong") return "bg-[var(--green-deep)]";
  if (group === "mid") return "bg-[var(--green-soft)]";
  return "border border-[var(--green-faint)] bg-[var(--hover)]";
}

function Slide05() {
  const reducedMotion = useReducedMotion();

  return (
    <SlideShell eyebrow="FIELD TEST" title="六大能力，两头分化">
      <div className="space-y-3">
        {abilities.map(([name, score, tag, group], index) => (
          <div key={name} className="grid grid-cols-[260px_1fr_58px] items-center gap-4">
            <div>
              <p className="text-[20px] font-medium text-[var(--ink)]">{name}</p>
              <p className="text-[18px] text-[var(--green-soft)]">{tag}</p>
            </div>
            <div className="h-8 overflow-hidden rounded-full border border-[var(--line)] bg-white">
              <motion.div
                className={`h-full rounded-full ${colorClass(group)}`}
                initial={{ width: reducedMotion ? `${(score / 5) * 100}%` : "0%" }}
                animate={{ width: `${(score / 5) * 100}%` }}
                transition={{ delay: reducedMotion ? 0 : index * 0.07, duration: reducedMotion ? 0 : 0.72 }}
              />
            </div>
            <p className="text-right text-[24px] font-medium text-[var(--green-deep)]">{score.toFixed(1)}</p>
          </div>
        ))}
      </div>

      <p className="mt-7 text-[26px] font-medium leading-relaxed text-[var(--ink)]">
        最容易惊艳的是强项，撑起产品的是弱项。
      </p>
    </SlideShell>
  );
}

export default Slide05;
