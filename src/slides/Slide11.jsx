import BrandMark from "../components/BrandMark.jsx";
import DotGrid from "../components/DotGrid.jsx";

function Slide11() {
  return (
    <section className="relative flex h-screen w-screen items-center justify-center overflow-hidden bg-[var(--bg)] px-6 text-center antialiased selection:bg-[var(--select)] selection:text-[var(--green-deep)] sm:px-8 lg:px-10">
      <DotGrid />
      <div className="relative z-[1] mx-auto max-w-6xl">
        <p className="mb-7 text-[14px] font-semibold uppercase tracking-[0.18em] text-[var(--green-accent)]">
          THE OPEN QUESTION
        </p>
        <h1 className="text-[56px] font-normal leading-[1.08] text-[var(--ink-strong)] md:text-[76px] lg:text-[92px]">
          连接，是被解决了，还是只是被搬给了 AI？
        </h1>
        <p className="mt-8 text-[22px] leading-relaxed text-[var(--green-muted)]">
          大概率扑街，但证明了团队能力。
        </p>
      </div>
      <BrandMark className="absolute bottom-10 right-32 z-[1] text-[var(--green-deep)]" />
    </section>
  );
}

export default Slide11;
