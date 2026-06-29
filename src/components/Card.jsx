function Card({ children, className = "" }) {
  return (
    <div className={`rounded-2xl border border-[var(--line)] bg-[var(--card)] ${className}`}>
      {children}
    </div>
  );
}

export default Card;
