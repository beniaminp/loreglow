interface CardBackProps {
  size?: "xs" | "sm" | "md" | "lg" | "fill";
  className?: string;
  style?: React.CSSProperties;
  label?: string;
}

/** The patterned back of a story card. */
export function CardBack({ size = "md", className = "", style, label }: CardBackProps) {
  return (
    <div
      className={`card-back card-back--${size} ${className}`}
      style={style}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <div className="card-back__inner">
        <svg viewBox="0 0 120 160" className="card-back__art" aria-hidden="true">
          <defs>
            <linearGradient id="cb-sky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#30246b" />
              <stop offset="0.55" stopColor="#1a1545" />
              <stop offset="1" stopColor="#131033" />
            </linearGradient>
            <linearGradient id="cb-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffe5a3" />
              <stop offset="1" stopColor="#e8a04c" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="112" height="152" rx="12" fill="url(#cb-sky)" />
          <rect x="9" y="9" width="102" height="142" rx="9" fill="none" stroke="rgba(255,226,163,0.55)" strokeWidth="1" />
          <rect x="13" y="13" width="94" height="134" rx="6" fill="none" stroke="rgba(255,226,163,0.2)" strokeWidth="0.8" strokeDasharray="2 3" />
          <g fill="rgba(255,226,163,0.55)">
            <circle cx="24" cy="24" r="1.2" />
            <circle cx="96" cy="24" r="1.2" />
            <circle cx="24" cy="136" r="1.2" />
            <circle cx="96" cy="136" r="1.2" />
            <circle cx="37" cy="47" r="0.9" />
            <circle cx="86" cy="40" r="1" />
            <circle cx="80" cy="118" r="0.9" />
            <circle cx="39" cy="112" r="1.1" />
            <circle cx="64" cy="28" r="0.9" />
          </g>
          <circle cx="60" cy="78" r="30" fill="none" stroke="rgba(255,226,163,0.18)" strokeWidth="0.9" />
          <circle cx="60" cy="78" r="39" fill="none" stroke="rgba(255,226,163,0.1)" strokeWidth="0.8" />
          <path d="M68.5 52.5a27 27 0 1 0 15.2 42.8 22 22 0 0 1-15.2-42.8Z" fill="url(#cb-gold)" />
          <path d="M76.5 58.5l2.3 5 5.4.6-4 3.6 1.1 5.3-4.8-2.7-4.7 2.7 1-5.3-4-3.6 5.5-.6Z" fill="#fff4d6" />
          <g stroke="rgba(255,226,163,0.4)" strokeWidth="0.8" fill="none">
            <path d="M24 78h14M82 78h14" />
            <path d="M60 26v14M60 116v14" />
          </g>
          <path d="M25 126c8-8 15-8 23 0s15 8 23 0 15-8 24 0" fill="none" stroke="rgba(255,226,163,0.28)" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M28 133c7-6 13-6 20 0s13 6 20 0 13-6 21 0" fill="none" stroke="rgba(255,226,163,0.16)" strokeWidth="1" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}
