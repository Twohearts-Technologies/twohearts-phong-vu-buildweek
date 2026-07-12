import type { HeaderContent } from "../../types/content";
import logo from "../../assets/twohearts-logo.svg";
import partnerLogo from "../../assets/phongvu-logo.jpg";

interface HeaderProps {
  content: HeaderContent;
}

export function Header({ content }: HeaderProps) {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(255,255,255,.94)",
        backdropFilter: "blur(8px)",
        borderBottom: "1px solid var(--th-line)",
      }}
    >
      <div
        style={{
          maxWidth: 1080,
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 66,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <img
            src={logo}
            alt={content.brandAlt}
            style={{ height: 26, display: "block" }}
          />
          <span
            style={{ color: "var(--th-ink-3)", fontWeight: 400, fontSize: 15 }}
          >
            ✕
          </span>
          <img
            src={partnerLogo}
            alt={content.partnerLabel}
            style={{
              height: 48,
              width: "auto",
              display: "block",
              transform: "translateY(-3px)",
            }}
          />
        </div>
        <div
          className="th-event-label"
          style={{
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: ".1em",
            textTransform: "uppercase",
            color: "var(--th-ink-3)",
          }}
        >
          {content.eventLabel}
        </div>
      </div>
    </header>
  );
}
