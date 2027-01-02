export interface ColourBlockProps {
  hex: string;
  label?: string;
  // Browser tooltip on hover.
  title?: string;
  className?: string;
}

// A solid colour shape. Size and rounding come from className, the colour from the SVG fill.
export const ColourBlock = ({
  hex,
  label,
  title,
  className = "",
}: ColourBlockProps) => (
  <span
    role={label ? "img" : undefined}
    aria-label={label}
    title={title}
    className={`relative block overflow-hidden after:absolute after:inset-0 after:rounded-[inherit] after:ring-1 after:ring-black/15 after:ring-inset ${className}`}
  >
    <svg aria-hidden="true" className="block size-full">
      <rect width="100%" height="100%" fill={hex} />
    </svg>
  </span>
);
