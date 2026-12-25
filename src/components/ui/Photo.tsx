export default function Photo({
  label,
  tone,
}: {
  label: string;
  tone: string;
}) {
  return (
    <div className={"photo " + tone}>
      <i />
      <i />
      <i />
      <span>Photo: {label}</span>
    </div>
  );
}
