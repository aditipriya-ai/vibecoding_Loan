"use client";

interface Option {
  id: string;
  name: string;
  hint?: string;
}

export function Select({
  label,
  value,
  onChange,
  options,
  allLabel,
  disabled,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  allLabel: string;
  disabled?: boolean;
}) {
  return (
    <label className="flex flex-col gap-1.5 min-w-[190px] flex-1">
      <span className="text-xs font-medium text-[var(--text-secondary)]">{label}</span>
      <select
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-1)] text-[var(--text-primary)] text-sm px-3 py-2 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[var(--series-region-northeast)]"
      >
        <option value="all">{allLabel}</option>
        {options.map((opt) => (
          <option key={opt.id} value={opt.id}>
            {opt.name}
          </option>
        ))}
      </select>
    </label>
  );
}
