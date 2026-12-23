type Option = { id: string };

/** Row of pill buttons that picks one option. */
export default function Switch<T extends Option>({ options, value, label, onChange }: { options: T[]; value: T; label: (o: T) => string; onChange: (o: T) => void }) {
  return (
    <div className="switch">
      {options.map((o) => (
        <button key={o.id} aria-pressed={o === value} onClick={() => onChange(o)}>{label(o)}</button>
      ))}
    </div>
  );
}
