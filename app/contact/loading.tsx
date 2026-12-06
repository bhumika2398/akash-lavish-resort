export default function Loading() {
  return (
    <div role="status" aria-label="Loading contact page">
      <div className="skeleton min-h-[50svh]" />
      <div className="wrap grid gap-3 py-section sm:grid-cols-2">{Array.from({ length: 6 }, (_, i) => <div key={i} className="skeleton h-12" />)}</div>
    </div>
  );
}
