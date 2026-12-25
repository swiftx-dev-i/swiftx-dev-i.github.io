export default function Tabs({ label, options, value, onChange }) {
  return (
    <div role="group" aria-label={label} className="flex gap-4 border-b border-black/10 dark:border-white/10">
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
            className={`-mb-px min-h-9 border-b-2 text-[13px] transition focus-visible:outline-2 focus-visible:outline-brand ${
              selected
                ? "border-brand font-medium text-ink dark:border-mint dark:text-white"
                : "border-transparent text-stone-500 hover:text-ink dark:text-stone-400 dark:hover:text-white"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
