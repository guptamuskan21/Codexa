
import logo from "../assets/codexa-logo.png";

export default function CodexaLogo({ size = "normal" }) {
  const compact = size === "small";

  return (
    <div className={`codexa-brand ${compact ? "compact" : ""}`}>
      <img
        src={logo}
        alt="Codexa logo"
        width={compact ? 44 : 58}
        height={compact ? 44 : 58}
        style={{
          objectFit: "contain",
          display: "block",
        }}
      />

      <span className="codexa-wordmark">Codexa</span>
    </div>
  );
}
