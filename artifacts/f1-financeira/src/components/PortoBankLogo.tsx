interface PortoBankLogoProps {
  variant?: "full" | "icon";
  className?: string;
  height?: number;
}

export function PortoBankLogo({
  variant = "full",
  className = "",
  height = 36,
}: PortoBankLogoProps) {
  if (variant === "icon") {
    return (
      <svg
        height={height}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="Porto Bank"
      >
        <rect width="40" height="40" rx="8" fill="#0032A0" />
        <path
          d="M11 10h9.5C23.537 10 26 12.463 26 15.5S23.537 21 20.5 21H15v9h-4V10z"
          fill="white"
        />
        <rect x="15" y="14" width="5" height="3" rx="1.5" fill="#0032A0" />
      </svg>
    );
  }

  return (
    <svg
      height={height}
      viewBox="0 0 160 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Porto Bank"
    >
      {/* Icon block */}
      <rect width="40" height="40" rx="8" fill="#0032A0" />
      {/* Stylised "P" letter */}
      <path
        d="M11 10h9.5C23.537 10 26 12.463 26 15.5S23.537 21 20.5 21H15v9h-4V10z"
        fill="white"
      />

      {/* Wordmark */}
      {/* "porto" */}
      <text
        x="50"
        y="22"
        fontFamily="'Inter', 'Helvetica Neue', Arial, sans-serif"
        fontWeight="800"
        fontSize="17"
        fill="#0032A0"
        letterSpacing="-0.5"
      >
        porto
      </text>
      {/* "bank" — lighter, smaller, below */}
      <text
        x="50"
        y="35"
        fontFamily="'Inter', 'Helvetica Neue', Arial, sans-serif"
        fontWeight="400"
        fontSize="11"
        fill="#5A7DB5"
        letterSpacing="2"
      >
        BANK
      </text>
    </svg>
  );
}
