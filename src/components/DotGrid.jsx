function DotGrid({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        backgroundImage: "radial-gradient(var(--green-deep) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
        opacity: 0.06,
      }}
    />
  );
}

export default DotGrid;
