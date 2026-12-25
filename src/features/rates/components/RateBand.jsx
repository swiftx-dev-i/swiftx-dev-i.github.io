import RateTile from "@/features/rates/components/RateTile.jsx";
import UpdatedButton from "@/features/rates/components/UpdatedButton.jsx";

export default function RateBand({ rates, changes, waiting }) {
  const { current } = rates;
  return (
    <header className="rounded-[22px] border border-transparent bg-ink p-3 text-[#f2f7f4] dark:border-white/10 sm:rounded-3xl sm:p-5 lg:p-7">
      <div className="flex items-center gap-2.5">
        <img src="/icon.svg" alt="" width="36" height="36" className="size-7 rounded-lg sm:size-8 lg:size-9" />
        <p className="flex-1 font-display text-[15px] font-semibold sm:text-base lg:text-lg">SwiftX Money</p>
        <UpdatedButton
          current={current}
          checkedAt={rates.checkedAt}
          loading={rates.loading}
          failed={rates.failed}
          onReload={rates.reload}
        />
      </div>

      <div className="mt-3 grid gap-2 sm:mt-4 sm:grid-cols-2 sm:gap-3 lg:mt-6 lg:grid-cols-[1.2fr_1fr_1fr] lg:items-end lg:gap-4">
        <div className="hidden lg:block">
          <h1 className="font-display text-3xl font-medium leading-tight">Today's rate</h1>
          <p className="mt-2 text-sm text-mist">Thai baht for every 1 lakh (100,000 Ks)</p>
        </div>
        <RateTile label="Kyat → Baht" rate={current?.k2b} change={changes.k2b} waiting={waiting} />
        <RateTile label="Baht → Kyat" rate={current?.b2k} change={changes.b2k} waiting={waiting} />
      </div>

      <p className="mt-2.5 text-center text-xs text-mist sm:mt-3 lg:hidden">THB per 1 lakh (100,000 Ks)</p>
    </header>
  );
}
