"use client";

export function RadioGroup<T extends string>({
  label,
  name,
  value,
  onChange,
  options,
}: {
  label: string;
  name: string;
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-xs font-medium text-[var(--text-secondary)]">{label}</span>
      <div role="radiogroup" aria-label={label} className="flex rounded-lg border border-[var(--border-hairline)] overflow-hidden">
        {options.map((opt, i) => {
          const checked = value === opt.value;
          return (
            <label
              key={opt.value}
              className={`flex items-center gap-1.5 px-3 py-2 text-sm cursor-pointer transition-colors ${
                checked
                  ? "bg-[var(--series-region-northeast)] text-white"
                  : "bg-[var(--surface-1)] text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/5"
              } ${i > 0 ? "border-l border-[var(--border-hairline)]" : ""}`}
            >
              <input
                type="radio"
                name={name}
                value={opt.value}
                checked={checked}
                onChange={() => onChange(opt.value)}
                className="sr-only"
              />
              {opt.label}
            </label>
          );
        })}
      </div>
    </div>
  );
}
