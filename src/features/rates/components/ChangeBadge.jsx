function badgeStyle(change) {
  if (change > 0) return "bg-mint/15 text-mint-soft";
  if (change < 0) return "bg-red-400/15 text-red-200";
  return "bg-white/10 text-mist";
}

function badgeText(change, short) {
  if (change > 0) return short ? `↑ ${change}` : `↑ ${change} today`;
  if (change < 0) return short ? `↓ ${Math.abs(change)}` : `↓ ${Math.abs(change)} today`;
  return "Same";
}

export default function ChangeBadge({ change, short = false }) {
  if (change == null) return null;
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-medium ${badgeStyle(change)}`}>
      {badgeText(change, short)}
    </span>
  );
}
