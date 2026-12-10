export default function Wordmark({ className = "", sub = false }: { className?: string; sub?: boolean }) {
  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span style={{ fontWeight: 300, letterSpacing: "0.22em" }}>SPINELLI</span>
      {sub && <span className="mt-[0.5em] text-[0.32em]" style={{ fontWeight: 500, letterSpacing: "0.62em" }}>INTERNATIONAL</span>}
    </span>
  );
}
