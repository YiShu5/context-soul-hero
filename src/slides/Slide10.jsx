import { Check, X } from "lucide-react";
import Card from "../components/Card.jsx";
import SlideShell from "../components/SlideShell.jsx";

const steps = [
  [
    "01",
    "救命",
    "冷启动人格校准",
    "导历史文本预训练 + 对齐率门槛",
    "分身第一天就像你",
  ],
  [
    "02",
    "筑墙",
    "行为透明度面板",
    "行动日志 + 决策理由 + 一键反馈 + 权限分级",
    "信任危机变品牌差异",
  ],
  [
    "03",
    "探钱",
    "灰度职场模式",
    "职业标签定向浏览 + 人脉价值评估",
    "向高付费场景收敛",
  ],
];

function Slide10() {
  return (
    <SlideShell eyebrow="IF I WERE PM" title="一个季度，三件事">
      <div className="mb-6 flex flex-wrap items-center gap-3 text-[26px] font-medium text-[var(--green-accent)]">
        <span>先救命</span>
        <span className="text-[var(--green-faint)]">→</span>
        <span>再筑墙</span>
        <span className="text-[var(--green-faint)]">→</span>
        <span>再探钱</span>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {steps.map(([number, verb, title, body, outcome]) => (
          <Card key={number} className="p-5">
            <div className="mb-4 inline-flex items-center gap-3 rounded-full bg-[var(--green-deep)] px-4 py-2 text-[18px] font-medium text-white">
              <span>{number} {verb}</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[var(--green-deep)]">
                <Check size={15} strokeWidth={3} />
              </span>
            </div>
            <h2 className="mb-3 text-[25px] font-medium text-[var(--ink)]">{title}</h2>
            <p className="mb-4 text-[18px] leading-relaxed text-[var(--green-muted)]">{body}</p>
            <p className="text-[20px] font-semibold leading-relaxed text-[var(--green-deep)]">→ {outcome}</p>
          </Card>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3 text-[20px] text-[var(--green-soft)]">
        <span className="font-medium">不做</span>
        <span className="inline-flex items-center gap-2 line-through">
          出海 Lite <X size={19} />
        </span>
        <span className="text-[var(--green-faint)]">｜</span>
        <span className="inline-flex items-center gap-2 line-through">
          记忆开放 SDK <X size={19} />
        </span>
        <span>—— 过早规模化。</span>
      </div>
    </SlideShell>
  );
}

export default Slide10;
