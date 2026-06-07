export function FormTextarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }) {
  const { label, id, ...rest } = props;
  const inputId = id || String(rest.name || label);
  return (
    <label className="grid gap-2 text-sm font-bold text-ink" htmlFor={inputId}>
      {label}
      <textarea id={inputId} className="min-h-32 rounded-md border border-slate-300 bg-white px-3 py-3 font-medium outline-none transition focus:border-secondary" {...rest} />
    </label>
  );
}
