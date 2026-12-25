export default function StatBox({ label, value, className = "" }) {
  return (
    <div className={`rounded-xl bg-stone-100 px-3 py-2 dark:bg-white/5 ${className}`}>
      <p className="text-[11px] text-stone-500 dark:text-stone-400">{label}</p>
      <p className="font-display text-base font-medium tabular-nums">{value}</p>
    </div>
  );
}
