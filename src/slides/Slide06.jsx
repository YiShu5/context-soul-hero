import Card from "../components/Card.jsx";
import SlideShell from "../components/SlideShell.jsx";

function Slide06() {
  return (
    <SlideShell eyebrow="CONTRADICTION 01" title={'从"被解放"，变成"做善后"'}>
      <div className="max-w-5xl">
        <Card className="border-l-8 border-l-[var(--green-deep)] p-6 lg:p-7">
          <p className="deck-body text-[var(--green-oncard)]">
            分身聊久变复读机，拿着关键词不分语境到处评论，用户反而想撤回。
          </p>
        </Card>

        <p className="mt-9 text-[42px] font-normal leading-[1.18] text-[var(--ink-strong)] lg:text-[58px]">
          "想撤回 → 代我社交的出发点就矛盾了。"
        </p>

        <p className="mt-7 text-[18px] font-semibold uppercase tracking-[0.18em] text-[var(--green-accent)]">
          结论｜核心主张当前未成立，且自我反噬。
        </p>
      </div>
    </SlideShell>
  );
}

export default Slide06;
