import { Search } from "lucide-react";

export interface AdminSearchFieldProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}

export const AdminSearchField = ({
  label,
  placeholder,
  value,
  onChange,
}: AdminSearchFieldProps) => (
  <div className="relative flex h-12 max-w-[420px] min-w-[220px] flex-1 items-center gap-2.5 rounded-xl bg-surface px-3.5 shadow-[inset_0_0_0_1.5px_var(--color-field)] focus-within:shadow-[inset_0_0_0_2px_var(--color-brand-600)]">
    <Search className="size-5 flex-none text-ink-muted" />
    <input
      type="search"
      aria-label={label}
      placeholder={placeholder}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="h-full min-w-0 flex-1 bg-transparent text-body font-medium outline-none placeholder:font-normal placeholder:text-ink-muted"
    />
  </div>
);
