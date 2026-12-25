import ChangeBadge from "./ChangeBadge.jsx";
import { perBaht, sayRate } from "../lib/format.js";

export default function RateTile({ label, rate, change }) {
  return (
    <section className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 sm:block sm:py-4">
      <div>
        <h2 className="text-xs font-medium text-mint-soft sm:text-sm">{label}</h2>
        <p className="mt-0.5 text-xs text-mist sm:hidden">{perBaht(rate)}</p>
      </div>

      <div className="text-right sm:mt-2 sm:text-left">
        <p className="font-display text-[34px] font-medium leading-none tabular-nums text-white sm:text-[40px] lg:text-5xl">
          {sayRate(rate)}
          <span className="ml-1.5 hidden font-sans text-xs font-normal text-mist sm:inline">THB</span>
        </p>
        <div className="mt-1.5 sm:hidden">
          <ChangeBadge change={change} short />
        </div>
      </div>

      <div className="mt-3 hidden items-center justify-between gap-2 sm:flex">
        <span className="text-xs text-mist">{perBaht(rate)}</span>
        <ChangeBadge change={change} />
      </div>
    </section>
  );
}
