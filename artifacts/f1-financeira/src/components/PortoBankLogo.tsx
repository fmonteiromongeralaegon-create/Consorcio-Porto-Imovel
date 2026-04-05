import logoSrc from "@assets/log_porto_bank_1775370054069.png";

interface PortoBankLogoProps {
  height?: number;
  className?: string;
}

export function PortoBankLogo({ height = 36, className = "" }: PortoBankLogoProps) {
  const CONTENT_TOP_PCT = 0.355;
  const CONTENT_BOTTOM_PCT = 0.635;
  const CONTENT_LEFT_PCT = 0.205;
  const CONTENT_RIGHT_PCT = 0.800;

  const contentHeightPct = CONTENT_BOTTOM_PCT - CONTENT_TOP_PCT;
  const contentWidthPct = CONTENT_RIGHT_PCT - CONTENT_LEFT_PCT;

  const imgRenderedHeight = height / contentHeightPct;
  const imgRenderedWidth = imgRenderedHeight;

  const marginTop = -(CONTENT_TOP_PCT * imgRenderedHeight);
  const marginLeft = -(CONTENT_LEFT_PCT * imgRenderedWidth);
  const containerWidth = contentWidthPct * imgRenderedWidth;

  return (
    <div
      className="ml-[40px] mr-[40px] rounded-tl-[10px] rounded-tr-[10px] rounded-br-[10px] rounded-bl-[10px]"
      style={{
        height,
        width: containerWidth,
        overflow: "hidden",
        flexShrink: 0,
        position: "relative",
      }}
      aria-label="Porto Bank"
    >
      <img
        src={logoSrc}
        alt=""
        aria-hidden="true"
        style={{
          height: imgRenderedHeight,
          width: imgRenderedWidth,
          position: "absolute",
          top: marginTop,
          left: marginLeft,
          mixBlendMode: "screen",
          userSelect: "none",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
