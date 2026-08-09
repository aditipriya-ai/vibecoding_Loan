"use client";

import { Region } from "@/lib/domain";

export interface RankedBroker {
  id: string;
  name: string;
  region: Region;
  units: number;
  volume: number;
  rank: number;
}

const REGION_COLOR_VAR: Record<Region, string> = {
  Northeast: "--series-region-northeast",
  Southeast: "--series-region-southeast",
  Midwest: "--series-region-midwest",
  Southwest: "--series-region-southwest",
  West: "--series-region-west",
};

const formatUnits = (n: number) => n.toLocaleString("en-US");
const formatVolume = (n: number) =>
  n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(2)}M` : `$${(n / 1000).toFixed(0)}K`;

export function RankingTable({
  brokers,
  metric,
}: {
  brokers: RankedBroker[];
  metric: "units" | "volume";
}) {
  const maxValue = Math.max(1, ...brokers.map((b) => (metric === "units" ? b.units : b.volume)));

  if (brokers.length === 0) {
    return (
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-1)] p-10 text-center">
        <p className="text-sm text-[var(--text-secondary)]">
          No closed loans match the selected filters. Try widening the region, time period, or loan
          criteria.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-1)] overflow-hidden">
      {/* Region legend — color is identity, never used alone (region name is always in the row too) */}
      <div className="flex flex-wrap gap-x-4 gap-y-1.5 px-5 pt-4 pb-3 border-b border-[var(--border-hairline)]">
        {(Object.keys(REGION_COLOR_VAR) as Region[]).map((region) => (
          <span key={region} className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
            <span
              className="inline-block w-2.5 h-2.5 rounded-full"
              style={{ background: `var(${REGION_COLOR_VAR[region]})` }}
            />
            {region}
          </span>
        ))}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-[var(--text-muted)] border-b border-[var(--border-hairline)]">
              <th className="px-5 py-3 font-medium w-12">Rank</th>
              <th className="px-2 py-3 font-medium">Broker</th>
              <th className="px-2 py-3 font-medium">Region</th>
              <th className="px-2 py-3 font-medium text-right" style={{ fontVariantNumeric: "tabular-nums" }}>
                Units
              </th>
              <th className="px-2 py-3 font-medium text-right" style={{ fontVariantNumeric: "tabular-nums" }}>
                Volume
              </th>
              <th className="px-5 py-3 font-medium w-[38%]">
                {metric === "units" ? "Units (relative)" : "Volume (relative)"}
              </th>
            </tr>
          </thead>
          <tbody>
            {brokers.map((b) => {
              const value = metric === "units" ? b.units : b.volume;
              const widthPct = Math.max(3, (value / maxValue) * 100);
              const colorVar = REGION_COLOR_VAR[b.region];
              return (
                <tr
                  key={b.id}
                  className="border-b border-[var(--border-hairline)] last:border-b-0 hover:bg-black/[0.02] dark:hover:bg-white/[0.03]"
                >
                  <td className="px-5 py-3 text-[var(--text-secondary)]" style={{ fontVariantNumeric: "tabular-nums" }}>
                    {b.rank}
                  </td>
                  <td className="px-2 py-3 text-[var(--text-primary)] font-medium">{b.name}</td>
                  <td className="px-2 py-3 text-[var(--text-secondary)]">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="inline-block w-2 h-2 rounded-full" style={{ background: `var(${colorVar})` }} />
                      {b.region}
                    </span>
                  </td>
                  <td
                    className={`px-2 py-3 text-right ${metric === "units" ? "text-[var(--text-primary)] font-semibold" : "text-[var(--text-secondary)]"}`}
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    {formatUnits(b.units)}
                  </td>
                  <td
                    className={`px-2 py-3 text-right ${metric === "volume" ? "text-[var(--text-primary)] font-semibold" : "text-[var(--text-secondary)]"}`}
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    {formatVolume(b.volume)}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-[10px] rounded-full bg-black/[0.04] dark:bg-white/[0.06]">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${widthPct}%`, background: `var(${colorVar})` }}
                        />
                      </div>
                      <span
                        className="text-xs text-[var(--text-secondary)] w-16 text-right shrink-0"
                        style={{ fontVariantNumeric: "tabular-nums" }}
                      >
                        {metric === "units" ? formatUnits(value) : formatVolume(value)}
                      </span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
