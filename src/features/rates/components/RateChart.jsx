import { memo } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useDarkMode } from "@/shared/hooks/useDarkMode.js";
import { sayRate } from "@/features/rates/utils/format.js";

function chartColors(seriesKey, dark) {
  const line = seriesKey === "k2b" ? (dark ? "#5dcaa5" : "#0b7a5a") : dark ? "#85b7eb" : "#185fa5";
  return { line, grid: dark ? "#262b29" : "#ecebe6", tick: dark ? "#9ca3a0" : "#78716c", dotRing: dark ? "#161b19" : "#ffffff" };
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length || payload[0].value == null) return null;
  return (
    <div className="rounded-lg bg-ink px-3 py-2 text-xs text-white shadow-lg">
      <p className="text-mist">{label}</p>
      <p className="font-display text-sm font-medium">{sayRate(payload[0].value)} THB</p>
    </div>
  );
}

function lastDot(lastIndex, colors) {
  return function Dot({ cx, cy, index }) {
    if (index !== lastIndex || cx == null || cy == null) return <g key={index} />;
    return <circle key={index} cx={cx} cy={cy} r={5} fill={colors.line} stroke={colors.dotRing} strokeWidth={2} />;
  };
}

function niceTicks(rates) {
  if (rates.length === 0) return [];
  const min = Math.min(...rates);
  const max = Math.max(...rates);
  const step = max - min > 30 ? 10 : 5;
  const low = Math.floor((min - 2) / step) * step;
  const high = Math.ceil((max + 2) / step) * step;
  const ticks = [];
  for (let value = low; value <= high; value += step) ticks.push(value);
  return ticks;
}

function RateChart({ points, seriesKey, description }) {
  const dark = useDarkMode();
  const colors = chartColors(seriesKey, dark);
  const rates = points.map((point) => point.rate).filter((rate) => rate != null);
  const ticks = niceTicks(rates);
  const domain = ticks.length ? [ticks[0], ticks[ticks.length - 1]] : ["auto", "auto"];
  const fillId = `fill-${seriesKey}`;

  return (
    <div role="img" aria-label={description} className="h-full w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={points} margin={{ top: 10, right: 0, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={colors.line} stopOpacity={0.28} />
              <stop offset="100%" stopColor={colors.line} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke={colors.grid} />
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: colors.tick }}
            interval="preserveStartEnd"
            minTickGap={28}
            tickMargin={8}
          />
          <YAxis
            orientation="right"
            domain={domain}
            allowDecimals={false}
            tickLine={false}
            axisLine={false}
            width={38}
            ticks={ticks}
            tick={{ fontSize: 11, fill: colors.tick }}
          />
          <Tooltip content={<ChartTooltip />} cursor={{ stroke: colors.tick, strokeDasharray: "3 3" }} />
          <Area
            type="monotone"
            dataKey="rate"
            stroke={colors.line}
            strokeWidth={2.5}
            fill={`url(#${fillId})`}
            dot={lastDot(points.length - 1, colors)}
            activeDot={{ r: 5, stroke: colors.dotRing, strokeWidth: 2 }}
            connectNulls
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default memo(RateChart);
