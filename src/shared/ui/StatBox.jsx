import Shimmer from "@/shared/ui/Shimmer.jsx";

export default function StatBox({ label, value, waiting, className = "" }) {
  return (
    <div className={`rounded-xl bg-stone-100 px-3 py-2 dark:bg-white/5 ${className}`}>
      <p className="text-[11px] text-stone-500 dark:text-stone-400">{label}</p>
      {waiting ? (
        <Shimmer className="my-[3px] h-[18px] w-10" />
      ) : (
        <p className="font-display text-base font-medium leading-6 tabular-nums">{value}</p>
      )}
    </div>
  );
}
