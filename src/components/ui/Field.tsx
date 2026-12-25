export default function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="lab">
      {label}
      <div>{children}</div>
      {error && <span className="err">{error}</span>}
    </label>
  );
}
