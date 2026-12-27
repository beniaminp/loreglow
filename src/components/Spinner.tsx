export function Spinner({ size = 22, label = "Loading" }: { size?: number; label?: string }) {
  return (
    <span className="spinner" role="status" aria-label={label} style={{ width: size, height: size }} />
  );
}

export function LoadingScreen({ label = "Shuffling the cards…" }: { label?: string }) {
  return (
    <div className="loading-screen">
      <div className="loading-screen__cards" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <p>{label}</p>
    </div>
  );
}
