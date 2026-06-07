export function FormSelect({ label, children, id, ...rest }: React.SelectHTMLAttributes<HTMLSelectElement> & { label: string; children: React.ReactNode }) {
  const selectId = id || String(rest.name || label);
  return (
    <label className="grid gap-2 text-sm font-bold text-ink" htmlFor={selectId}>
      {label}
      <select id={selectId} className="rounded-md border border-slate-300 bg-white px-3 py-3 font-medium outline-none transition focus:border-secondary" {...rest}>
        {children}
      </select>
    </label>
  );
}
