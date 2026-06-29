import Card from "../components/Card.jsx";
import SlideShell from "../components/SlideShell.jsx";

function Slide07() {
  return (
    <SlideShell eyebrow="CONTRADICTION 02" title="生死线在留存，不在获客">
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_320px_1fr]">
        <div className="text-center">
          <p className="text-[92px] font-normal leading-none text-[var(--green-deep)]">3.8</p>
          <p className="mt-3 text-[20px] text-[var(--green-muted)]">App Store 均分</p>
        </div>
        <svg viewBox="0 0 320 150" role="img" aria-label="score decline" className="h-[150px] w-full">
          <path d="M28 44 C98 42 142 62 194 89 S276 111 296 120" fill="none" stroke="var(--green-faint)" strokeWidth="7" strokeLinecap="round" />
          <path d="M266 106 L296 120 L270 136" fill="none" stroke="var(--green-deep)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="text-center">
          <p className="text-[92px] font-normal leading-none text-[var(--green-faint)]">3.24</p>
          <p className="mt-3 text-[20px] text-[var(--green-muted)]">4 个月</p>
        </div>
      </div>

      <Card className="mt-8 p-5 text-center">
        <p className="text-[24px] leading-relaxed text-[var(--green-oncard)]">
          小红书最高频 ——「玩 3 天就不打开」
        </p>
      </Card>

      <p className="mt-6 text-center text-[32px] font-medium text-[var(--ink)]">
        获客满分 × 留存崩塌 = 资源错配
      </p>
    </SlideShell>
  );
}

export default Slide07;
