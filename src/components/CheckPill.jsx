import { Check } from "lucide-react";

function CheckPill({ children, dark = true, className = "" }) {
  return (
    <span
      className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-[18px] font-medium ${
        dark
          ? "bg-[var(--green-deep)] text-white shadow-md shadow-emerald-950/5"
          : "border border-[var(--line)] bg-white text-[var(--green-deep)]"
      } ${className}`}
    >
      <span>{children}</span>
      {dark ? (
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[var(--green-deep)]">
          <Check size={15} strokeWidth={3} />
        </span>
      ) : null}
    </span>
  );
}

export default CheckPill;
