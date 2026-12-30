export function TrendzLogo({ size = 30, showWord = true }: { size?: number; showWord?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Trendz"
      >
        {/* Ink square stamp with lime corner — brutalist mark */}
        <rect x="1" y="1" width="30" height="30" rx="3" fill="var(--ink)" />
        <rect x="20" y="1" width="11" height="11" rx="0" fill="var(--lime)" />
        {/* Ascending bars */}
        <path
          d="M5 24 L5 19 L8 19 L8 24 Z M10 24 L10 15 L13 15 L13 24 Z M15 24 L15 11 L18 11 L18 24 Z M20 24 L20 16 L23 16 L23 24 Z M25 24 L25 14 L28 14 L28 24 Z"
          fill="var(--paper)"
        />
      </svg>
      {showWord && (
        <span
          className="text-xl tracking-tight leading-none"
          style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontWeight: 400 }}
        >
          Trendz<span className="text-[oklch(0.55_0.18_130)]">.</span>
        </span>
      )}
    </div>
  );
}
