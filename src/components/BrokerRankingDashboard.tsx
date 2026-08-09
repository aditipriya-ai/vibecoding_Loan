"use client";

import { useMemo, useState } from "react";
import {
  LOAN_TYPES,
  REGIONS,
  LoanTypeId,
  PurposeId,
  purposesFor,
  productsFor,
  occupanciesFor,
} from "@/lib/domain";
import { BROKERS, TRANSACTIONS, AVAILABLE_YEARS, MONTH_NAMES } from "@/lib/sampleData";
import { Select } from "./Select";
import { RadioGroup } from "./RadioGroup";
import { RankingTable, RankedBroker } from "./RankingTable";
import { AssumptionsPanel } from "./AssumptionsPanel";

type Metric = "units" | "volume";
type ViewBy = "month" | "year";

export function BrokerRankingDashboard() {
  const [region, setRegion] = useState<string>("all");
  const [loanTypeId, setLoanTypeId] = useState<string>("all");
  const [purposeId, setPurposeId] = useState<string>("all");
  const [productId, setProductId] = useState<string>("all");
  const [occupancyId, setOccupancyId] = useState<string>("all");

  const [metric, setMetric] = useState<Metric>("units");
  const [viewBy, setViewBy] = useState<ViewBy>("month");
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [selectedMonth, setSelectedMonth] = useState<number>(7);

  // Cascading options — each level is derived from the parent(s) it actually
  // depends on (see AssumptionsPanel: Product depends on Purpose too, not just Loan Type).
  const availablePurposes = useMemo(() => purposesFor(loanTypeId as LoanTypeId | "all"), [loanTypeId]);
  const availableProducts = useMemo(
    () => productsFor(loanTypeId as LoanTypeId | "all", purposeId as PurposeId | "all"),
    [loanTypeId, purposeId]
  );
  const availableOccupancies = useMemo(
    () => occupanciesFor(loanTypeId as LoanTypeId | "all", productId),
    [loanTypeId, productId]
  );

  // Cascade resets: changing a parent filter clears children that may no longer be valid.
  function handleLoanTypeChange(value: string) {
    setLoanTypeId(value);
    setPurposeId("all");
    setProductId("all");
    setOccupancyId("all");
  }
  function handlePurposeChange(value: string) {
    setPurposeId(value);
    setProductId("all");
    setOccupancyId("all");
  }
  function handleProductChange(value: string) {
    setProductId(value);
    setOccupancyId("all");
  }

  function resetFilters() {
    setRegion("all");
    handleLoanTypeChange("all");
  }

  const rankedBrokers: RankedBroker[] = useMemo(() => {
    const filtered = TRANSACTIONS.filter((t) => {
      if (region !== "all" && t.region !== region) return false;
      if (loanTypeId !== "all" && t.loanTypeId !== loanTypeId) return false;
      if (purposeId !== "all" && t.purposeId !== purposeId) return false;
      if (productId !== "all" && t.productId !== productId) return false;
      if (occupancyId !== "all" && t.occupancyId !== occupancyId) return false;
      if (t.year !== selectedYear) return false;
      if (viewBy === "month" && t.month !== selectedMonth) return false;
      return true;
    });

    const totals = new Map<string, { units: number; volume: number }>();
    for (const t of filtered) {
      const cur = totals.get(t.brokerId) ?? { units: 0, volume: 0 };
      cur.units += 1;
      cur.volume += t.volume;
      totals.set(t.brokerId, cur);
    }

    return BROKERS.map((b) => ({ ...b, ...(totals.get(b.id) ?? { units: 0, volume: 0 }) }))
      .filter((b) => b.units > 0)
      .sort((a, b) => (metric === "units" ? b.units - a.units : b.volume - a.volume))
      .map((b, i) => ({ ...b, rank: i + 1 }));
  }, [region, loanTypeId, purposeId, productId, occupancyId, selectedYear, selectedMonth, viewBy, metric]);

  const totalUnits = rankedBrokers.reduce((sum, b) => sum + b.units, 0);
  const totalVolume = rankedBrokers.reduce((sum, b) => sum + b.volume, 0);

  return (
    <div className="flex flex-col gap-5">
      <header>
        <h1 className="text-2xl font-semibold text-[var(--text-primary)]">Broker Rankings</h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Rank brokers by closed-loan unit count or dollar volume, filtered by region, time period, and
          loan criteria.
        </p>
      </header>

      <AssumptionsPanel />

      <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-1)] p-5 flex flex-col gap-4">
        <div className="flex flex-wrap gap-4">
          <Select
            label="Region"
            allLabel="All Regions"
            value={region}
            onChange={setRegion}
            options={REGIONS.map((r) => ({ id: r, name: r }))}
          />
          <Select
            label="Loan Type"
            allLabel="All Loan Types"
            value={loanTypeId}
            onChange={handleLoanTypeChange}
            options={LOAN_TYPES.map((lt) => ({ id: lt.id, name: `${lt.name} (${lt.category})` }))}
          />
          <Select
            label="Purpose Type"
            allLabel="All Purposes"
            value={purposeId}
            onChange={handlePurposeChange}
            options={availablePurposes.map((p) => ({ id: p.id, name: p.name }))}
          />
          <Select
            label="Loan Product"
            allLabel="All Products"
            value={productId}
            onChange={handleProductChange}
            options={availableProducts.map((p) => ({ id: p.id, name: p.name }))}
          />
          <Select
            label="Occupancy Type"
            allLabel="All Occupancy Types"
            value={occupancyId}
            onChange={setOccupancyId}
            options={availableOccupancies.map((o) => ({ id: o.id, name: o.name }))}
          />
        </div>

        <div className="flex flex-wrap items-end gap-4 pt-3 border-t border-[var(--border-hairline)]">
          <RadioGroup<Metric>
            label="Rank By"
            name="metric"
            value={metric}
            onChange={setMetric}
            options={[
              { value: "units", label: "Unit Count" },
              { value: "volume", label: "Volume ($)" },
            ]}
          />
          <RadioGroup<ViewBy>
            label="View By"
            name="viewBy"
            value={viewBy}
            onChange={setViewBy}
            options={[
              { value: "month", label: "Month" },
              { value: "year", label: "Year" },
            ]}
          />
          {viewBy === "month" && (
            <Select
              label="Month"
              allLabel="Select a month"
              value={String(selectedMonth)}
              onChange={(v) => setSelectedMonth(Number(v))}
              options={MONTH_NAMES.map((name, i) => ({ id: String(i + 1), name }))}
            />
          )}
          <Select
            label="Year"
            allLabel="Select a year"
            value={String(selectedYear)}
            onChange={(v) => setSelectedYear(Number(v))}
            options={AVAILABLE_YEARS.map((y) => ({ id: String(y), name: String(y) }))}
          />
          <button
            onClick={resetFilters}
            className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] underline underline-offset-2 mb-2"
          >
            Reset filters
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatTile label="Brokers ranked" value={rankedBrokers.length.toLocaleString("en-US")} />
        <StatTile label="Total units closed" value={totalUnits.toLocaleString("en-US")} />
        <StatTile
          label="Total volume closed"
          value={
            totalVolume >= 1_000_000
              ? `$${(totalVolume / 1_000_000).toFixed(2)}M`
              : `$${(totalVolume / 1000).toFixed(0)}K`
          }
        />
      </section>

      <RankingTable brokers={rankedBrokers} metric={metric} />
    </div>
  );
}

function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-1)] p-4">
      <p className="text-xs text-[var(--text-secondary)]">{label}</p>
      <p className="text-2xl font-semibold text-[var(--text-primary)] mt-1">{value}</p>
    </div>
  );
}
