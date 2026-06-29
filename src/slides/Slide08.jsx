import Card from "../components/Card.jsx";
import CheckPill from "../components/CheckPill.jsx";
import SlideShell from "../components/SlideShell.jsx";

function Slide08() {
  return (
    <SlideShell eyebrow="WHAT USERS SAY" title="夸与骂，同一个根">
      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="p-6">
          <h2 className="mb-5 text-[30px] font-medium text-[var(--green-deep)]">好评</h2>
          <p className="mb-6 text-[38px] font-normal leading-[1.2] text-[var(--ink)]">
            「你需要的，只是表达。」
          </p>
          <div className="flex flex-wrap gap-3">
            <CheckPill>低社交压力</CheckPill>
            <CheckPill>被看见</CheckPill>
            <CheckPill>归属感</CheckPill>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="mb-5 text-[30px] font-medium text-[var(--green-soft)]">差评</h2>
          <div className="space-y-4 text-[24px] leading-relaxed text-[var(--green-oncard)]">
            <p>AI 浓度过高 · 评论区同质化</p>
            <p>"AI 社交是伪命题？"</p>
            <p>"像招聘，不像社交"</p>
          </div>
        </Card>
      </div>

      <p className="mt-7 text-center text-[24px] leading-relaxed text-[var(--green-muted)]">
        夸和骂，根子是同一个 —— 分身的活跃。
      </p>
    </SlideShell>
  );
}

export default Slide08;
