"use client";

const NOTES = [
  {
    title: "Occupancy is restricted by Loan Type, not just filtered.",
    body: "FHA, VA, and USDA are government-backed agency products and are primary-residence only in this data model — Second Home and Investment Property are removed from the Occupancy dropdown (not just filtered to zero results) when one of those loan types is selected. Selecting Non-QM's DSCR product narrows Occupancy further, to Investment Property only, since DSCR loans are underwritten on rental cash flow and are never written owner-occupied.",
  },
  {
    title: "Loan Product depends on Purpose, not on Loan Type alone.",
    body: "As requested, Loan Product cascades from Loan Type — but a literal single-parent cascade would let “FHA Streamline Refinance” appear while Purpose = Purchase, which cannot happen in practice. Loan Product here filters on the combination of Loan Type + Purpose, so the product list only ever shows products valid for both.",
  },
  {
    title: "Dropdown order was adjusted: Purpose before Loan Product.",
    body: "Because Loan Product depends on Purpose (previous point), Purpose Type is positioned before Loan Product in the filter bar even though Loan Type remains the top-level filter both depend on.",
  },
  {
    title: "“Region” is assumed to be the closed loan's property region.",
    body: "Ranking is grouped by the region where each broker's loans closed, not the broker's home office / licensed region. If your source system tracks brokers as licensed in one region but originating loans in another, this will need a second Region field (e.g. “Broker Home Region” vs “Property Region”).",
  },
  {
    title: "“Month and Year” radio is interpreted as a “View By” granularity toggle.",
    body: "Month view ranks brokers within one specific month; Year view aggregates all months in the selected year. Confirm this matches intent — an alternative reading is a custom date-range picker rather than a granularity switch.",
  },
  {
    title: "Home Equity / Second Lien is its own Loan Type, not a Conventional product.",
    body: "HELOC, HELOAN (closed-end second), and Piggyback/Combo seconds (e.g. 80-10-10) are bank/credit-union portfolio products subordinate to a first-lien mortgage — they aren't sold to Fannie Mae/Freddie Mac, so they're modeled as a distinct Non-Agency Loan Type rather than nested under Conventional. Piggyback is tied to Purpose = Purchase (it only exists alongside a simultaneous purchase-money first lien); HELOC and HELOAN are tied to Purpose = Home Equity / Second Lien.",
  },
];

export function AssumptionsPanel() {
  return (
    <details className="rounded-xl border border-[var(--status-warning)]/40 bg-[var(--status-warning)]/[0.06] open:pb-4">
      <summary className="cursor-pointer select-none px-5 py-3 text-sm font-semibold text-[var(--text-primary)] flex items-center gap-2">
        <span
          className="inline-flex items-center justify-center w-5 h-5 rounded-full text-white text-xs shrink-0"
          style={{ background: "var(--status-warning)" }}
        >
          !
        </span>
        Logical discrepancies found in the requested filter design (click to expand)
      </summary>
      <ol className="px-5 flex flex-col gap-3 mt-1">
        {NOTES.map((note, i) => (
          <li key={note.title} className="text-sm">
            <p className="font-medium text-[var(--text-primary)]">
              {i + 1}. {note.title}
            </p>
            <p className="text-[var(--text-secondary)] mt-0.5">{note.body}</p>
          </li>
        ))}
      </ol>
    </details>
  );
}
