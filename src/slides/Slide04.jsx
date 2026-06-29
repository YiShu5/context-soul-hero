import Card from "../components/Card.jsx";
import SlideShell from "../components/SlideShell.jsx";

const metrics = [
  ["每人", "5 个码"],
  ["闲鱼炒到", "¥100"],
  ["融资", "> $3000 万"],
];

function Slide04() {
  return (
    <SlideShell eyebrow="HOW IT BLEW UP" title="邀请码 = 社交货币">
      <div className="text-center">
        <p className="text-[112px] font-normal leading-none text-[var(--green-deep)] lg:text-[140px]">
          ≈ 50 万
        </p>
        <p className="mt-4 text-[22px] text-[var(--green-muted)]">内测首日注册 · 零投放</p>
      </div>

      <div className="mt-9 grid gap-4 lg:grid-cols-3">
        {metrics.map(([label, value]) => (
          <Card key={label} className="p-5 text-center">
            <p className="text-[18px] font-semibold uppercase tracking-[0.14em] text-[var(--green-accent)]">
              {label}
            </p>
            <p className="mt-2 text-[34px] font-medium text-[var(--ink)]">{value}</p>
          </Card>
        ))}
      </div>

      <p className="mt-5 text-center text-[18px] leading-relaxed text-[var(--green-muted)]">
        阿里·蚂蚁·启明·五源。获客满分 —— 但这是陷阱的前半句。
      </p>
    </SlideShell>
  );
}

export default Slide04;
