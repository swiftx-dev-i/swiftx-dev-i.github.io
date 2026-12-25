import { memo } from "react";
import { IconRefresh } from "@tabler/icons-react";
import { sayTime, sayWhen } from "@/features/rates/utils/format.js";

function updatedText(current, checkedAt, failed) {
  if (failed && !current) return "Couldn't load";
  if (current?.at) return `Updated ${sayWhen(current.at)}`;
  if (checkedAt) return `Updated ${sayWhen(checkedAt)}`;
  return "Loading…";
}

function shortText(current, checkedAt, failed) {
  if (failed && !current) return "Offline";
  const at = current?.at ?? checkedAt;
  return at ? sayTime(at) : "…";
}

function UpdatedButton({ current, checkedAt, loading, failed, onReload }) {
  return (
    <button
      type="button"
      onClick={onReload}
      aria-label="Reload rates"
      className="flex min-h-10 items-center gap-2 rounded-full px-2 text-xs text-mist transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-mint"
    >
      <span className={failed ? "text-red-300" : "text-mint"} aria-hidden="true">●</span>
      <span className="sm:hidden">{shortText(current, checkedAt, failed)}</span>
      <span className="hidden sm:inline">{updatedText(current, checkedAt, failed)}</span>
      <IconRefresh size={18} className={`text-mint-soft ${loading ? "animate-spin" : ""}`} aria-hidden="true" />
    </button>
  );
}

export default memo(UpdatedButton);
