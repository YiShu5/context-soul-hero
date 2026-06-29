import Card from "../components/Card.jsx";
import CheckPill from "../components/CheckPill.jsx";
import SlideShell from "../components/SlideShell.jsx";

const rivals = [
  ["Second Me", "也做分身，偏辅助你自己社交"],
  ["星野 · Character.ai", "角色扮演，更像单机陪伴"],
  ["多闪", "真人社交 + AI 辅助"],
];

function Slide03() {
  return (
    <SlideShell eyebrow="THE MARKET & RIVALS" title={'它想做"新的社交网络"'}>
      <div className="grid items-stretch gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Card className="flex flex-col justify-center p-7">
          <p className="text-[76px] font-normal leading-none text-[var(--green-deep)] lg:text-[92px]">
            CAGR
            <br />
            25-31%
          </p>
          <p className="mt-5 text-[20px] leading-relaxed text-[var(--green-muted)]">
            全球 AI 陪伴市场年增速
          </p>
        </Card>

        <div className="grid gap-4">
          {rivals.map(([name, body]) => (
            <Card key={name} className="flex items-center justify-between gap-5 p-5">
              <h2 className="text-[28px] font-medium text-[var(--ink)]">{name}</h2>
              <p className="max-w-md text-right text-[18px] leading-relaxed text-[var(--green-soft)]">{body}</p>
            </Card>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <CheckPill>Elys = 第四种：AI 与人共存的全新社交网络</CheckPill>
      </div>
    </SlideShell>
  );
}

export default Slide03;
