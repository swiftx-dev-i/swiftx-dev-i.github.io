import { memo } from "react";
import ChangeBadge from "@/features/rates/components/ChangeBadge.jsx";
import Shimmer from "@/shared/ui/Shimmer.jsx";
import { perBaht, sayRate } from "@/features/rates/utils/format.js";

function RateNumber({ rate, waiting }) {
  if (waiting) return <Shimmer onDark className="h-[34px] w-24 sm:h-10 sm:w-28 lg:h-12 lg:w-32" />;
  return (
    <p className="font-display text-[34px] font-medium leading-none tabular-nums text-white sm:text-[40px] lg:text-5xl">
      {sayRate(rate)}
      <span className="ml-1.5 hidden font-sans text-xs font-normal text-mist sm:inline">THB</span>
    </p>
  );
}

function PerBaht({ rate, waiting }) {
  if (waiting) return <Shimmer onDark className="h-4 w-20" />;
  return <span className="block h-4 text-xs leading-4 text-mist">{perBaht(rate)}</span>;
}

function Badge({ change, waiting, short }) {
  if (waiting) return <Shimmer onDark className="h-5 w-14 rounded-full" />;
  return <ChangeBadge change={change} short={short} />;
}

function RateTile({ label, rate, change, waiting }) {
  return (
    <section className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 sm:block sm:py-4">
      <div>
        <h2 className="text-xs font-medium text-mint-soft sm:text-sm">{label}</h2>
        <div className="mt-0.5 sm:hidden">
          <PerBaht rate={rate} waiting={waiting} />
        </div>
      </div>

      <div className="flex flex-col items-end sm:mt-2 sm:items-start">
        <RateNumber rate={rate} waiting={waiting} />
        <div className="mt-1.5 flex h-5 items-center sm:hidden">
          <Badge change={change} waiting={waiting} short />
        </div>
      </div>

      <div className="mt-3 hidden h-5 items-center justify-between gap-2 sm:flex">
        <PerBaht rate={rate} waiting={waiting} />
        <Badge change={change} waiting={waiting} />
      </div>
    </section>
  );
}

export default memo(RateTile);
