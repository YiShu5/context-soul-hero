import Card from "../components/Card.jsx";
import SlideShell from "../components/SlideShell.jsx";

const verdicts = [
  ["01", "代理社交当前未成立，会反噬"],
  ["02", "生死线在留存，不在获客"],
  ["03", "高维匹配仍是承诺，未验证（冷启动 2/5）"],
  ["04", 'ACCEPT 是护城河，但过度克制牺牲"有用性"'],
];

function Slide09() {
  return (
    <SlideShell eyebrow="VERDICT" title="四条结论">
      <div className="grid gap-5 lg:grid-cols-2">
        {verdicts.map(([number, text]) => (
          <Card key={number} className="min-h-36 p-6">
            <p className="mb-4 text-[46px] font-normal leading-none text-[var(--green-faint)]">{number}</p>
            <p className="text-[26px] font-medium leading-snug text-[var(--ink)]">{text}</p>
          </Card>
        ))}
      </div>
    </SlideShell>
  );
}

export default Slide09;
