interface LumenTokenProps {
  color: string;
  size?: number;
  className?: string;
  muted?: boolean;
}

/**
 * The Loreglow player marker: a coloured orb holding a bright four-point "lumen" spark.
 * An original player marker for Loreglow: a coloured orb holding a bright Lumen spark.
 */
export function LumenToken({ color, size = 36, className = "", muted = false }: LumenTokenProps) {
  return (
    <svg
      className={`lumen-token ${muted ? "lumen-token--muted" : ""} ${className}`}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <circle cx="24" cy="24" r="23" fill={color} />
      <circle cx="24" cy="24" r="23" fill="none" stroke="rgba(255,255,255,0.32)" strokeWidth="1.6" />
      <circle cx="24" cy="24" r="17" fill="rgba(255,255,255,0.1)" />
      <path
        d="M24 7.4c1.7 9 5.8 13.2 15.2 15.1.6.1.6 1 0 1.1-9.4 1.9-13.5 6.1-15.2 15.1-.1.6-.9.6-1 0-1.7-9-5.8-13.2-15.2-15.1-.6-.1-.6-1 0-1.1 9.4-1.9 13.5-6.1 15.2-15.1.1-.6.9-.6 1 0Z"
        fill="#fff8ec"
      />
      <circle cx="24" cy="23.6" r="3.4" fill={color} />
      <circle cx="24" cy="23.6" r="1.6" fill="#fff8ec" />
      <circle cx="11.6" cy="12.2" r="1.6" fill="#fff8ec" opacity="0.85" />
      <circle cx="37" cy="35.2" r="1.35" fill="#fff1c9" opacity="0.85" />
      <circle cx="36" cy="12.8" r="1.05" fill="#fff8ec" opacity="0.6" />
    </svg>
  );
}
