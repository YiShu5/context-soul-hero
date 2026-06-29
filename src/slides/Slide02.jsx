import { ChevronRight } from "lucide-react";
import Card from "../components/Card.jsx";
import SlideShell from "../components/SlideShell.jsx";

const steps = [
  { label: "浏览", tag: "AI" },
  { label: "筛选", tag: "AI" },
  { label: "互动", tag: "AI" },
  { label: "转化", tag: "【你接管】", active: true },
];

const mechanisms = [
  ["代社交", "分身 24h 在线，自己判断点赞/评论/忽略"],
  ["记忆飞轮", "你的每次纠偏写进记忆，越用越像你"],
  ["Accept 接管", "重要互动，分身交还给真人"],
];

function Slide02() {
  return (
    <SlideShell eyebrow="WHAT IT IS" title="它替你跑社交的前 80%">
      <div className="space-y-8">
        <Card className="p-5 lg:p-6">
          <div className="grid grid-cols-4 items-center gap-2">
            {steps.map((step, index) => (
              <div key={step.label} className="relative flex items-center">
                <div
                  className={`flex min-h-24 w-full flex-col items-center justify-center rounded-2xl border px-3 text-center ${
                    step.active
                      ? "border-[var(--green-deep)] bg-[var(--green-deep)] text-white"
                      : "border-[var(--line)] bg-white text-[var(--green-deep)]"
                  }`}
                >
                  <span className="mb-2 text-[18px] font-semibold uppercase tracking-[0.14em] opacity-80">
                    {step.tag}
                  </span>
                  <span className="text-[28px] font-medium">{step.label}</span>
                </div>
                {index < steps.length - 1 ? (
                  <ChevronRight className="absolute -right-4 z-[1] text-[var(--green-faint)]" size={28} />
                ) : null}
              </div>
            ))}
          </div>
          <p className="mt-5 text-center text-[18px] leading-relaxed text-[var(--green-muted)]">
            AI 包前三步，你只接管"转化"那一下。
          </p>
        </Card>

        <div className="grid gap-4 lg:grid-cols-3">
          {mechanisms.map(([title, body]) => (
            <Card key={title} className="p-5 lg:p-6">
              <h2 className="mb-3 text-[26px] font-medium text-[var(--ink)]">{title}</h2>
              <p className="text-[18px] leading-relaxed text-[var(--green-muted)]">{body}</p>
            </Card>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}

export default Slide02;
