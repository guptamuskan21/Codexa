
export default function CodexaLogo({ size = "normal" }) {
  const compact = size === "small";

  return (
    <div className={`codexa-brand ${compact ? "compact" : ""}`}>
      <svg
        viewBox="0 0 48 48"
        width={compact ? 32 : 42}
        height={compact ? 32 : 42}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Codexa logo"
      >
        <defs>
          <linearGradient id="codexa-gradient" x1="4" y1="4" x2="44" y2="44">
            <stop offset="0%" stopColor="#B45CFF" />
            <stop offset="100%" stopColor="#387BFF" />
          </linearGradient>
        </defs>

        <path
          d="M36 11H23C13.5 11 7 17 7 24S13.5 37 23 37H36"
          stroke="url(#codexa-gradient)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M36 11V17M36 31V37"
          stroke="#B45CFF"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="24" cy="24" r="3" fill="#FFFFFF" />
      </svg>

      <span className="codexa-wordmark">Codexa</span>
    </div>
  );
}
