import logoSrc from "@assets/log_porto_bank_1775370054069.png";

interface PortoBankLogoProps {
  height?: number;
  className?: string;
}

export function PortoBankLogo({ height = 36, className = "" }: PortoBankLogoProps) {
  const CONTENT_TOP_PCT = 0.355;
  const CONTENT_BOTTOM_PCT = 0.640;
  const contentHeightPct = CONTENT_BOTTOM_PCT - CONTENT_TOP_PCT;

  const imgRenderedHeight = height / contentHeightPct;
  const marginTop = -(CONTENT_TOP_PCT * imgRenderedHeight);
  const marginBottom = -((1 - CONTENT_BOTTOM_PCT) * imgRenderedHeight);

  return (
    <div
      className={className}
      style={{ display: "inline-flex", alignItems: "center", flexShrink: 0 }}
      aria-label="Porto Bank"
    >
      <img
        src={logoSrc}
        alt=""
        aria-hidden="true"
        style={{
          height: imgRenderedHeight,
          width: "auto",
          display: "block",
          marginTop,
          marginBottom,
          mixBlendMode: "screen",
          userSelect: "none",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
