import logo from "@/assets/logo.png";

interface BrandLogoProps {
  className?: string;
  decorative?: boolean;
}

/** Horizontal lockup uses the original transparent 1920×1920 artwork, cropped into its original symbol and name. */
export function BrandLogo({ className, decorative = false }: BrandLogoProps) {
  return (
    <svg viewBox="0 0 760 178" className={className} role={decorative ? undefined : "img"} aria-hidden={decorative || undefined} aria-label={decorative ? undefined : "Топ-Спин — клуб настольного тенниса"} xmlns="http://www.w3.org/2000/svg">
      <svg x="5" y="12" width="249" height="89" viewBox="650 620 615 205" overflow="hidden">
        <image href={logo} x="0" y="0" width="1920" height="1920"/>
      </svg>
      <svg x="265" y="8" width="490" height="100" viewBox="410 875 1095 205" overflow="hidden">
        <image href={logo} x="0" y="0" width="1920" height="1920"/>
      </svg>
      <path d="M10 145H113M647 145H750" stroke="#D8BA83" strokeWidth="3" strokeLinecap="round"/>
      <text x="380" y="151" textAnchor="middle" fill="#F4F1EA" fontSize="23" fontFamily="Arial, sans-serif" fontWeight="500" letterSpacing="3" textLength="504" lengthAdjust="spacingAndGlyphs">КЛУБ НАСТОЛЬНОГО ТЕННИСА</text>
    </svg>
  );
}
