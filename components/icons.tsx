import type { SVGProps } from "react";

const Icon = ({ children, ...props }: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.3"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    {children}
  </svg>
);

export const MenuIcon = () => <Icon><path d="M4 7h16M4 12h16M4 17h16" /></Icon>;
export const SearchIcon = () => <Icon><circle cx="10.5" cy="10.5" r="6" /><path d="m15 15 5 5" /></Icon>;
export const CloseIcon = () => <Icon><path d="m5 5 14 14M19 5 5 19" /></Icon>;
export const ChevronIcon = ({ className }: { className?: string }) => <Icon className={className}><path d="m9 5 7 7-7 7" /></Icon>;
export const FilterIcon = () => <Icon><path d="M4 8h8M18 8h2M4 16h2M12 16h8" /><circle cx="15" cy="8" r="2.5" /><circle cx="9" cy="16" r="2.5" /></Icon>;
export const AccountIcon = () => <Icon><circle cx="12" cy="8" r="3.75" /><path d="M4.5 20c.6-4 3.6-6 7.5-6s6.9 2 7.5 6" /></Icon>;
export const BagIcon = () => <Icon><path d="M5 8.5h14V20H5zM8.5 8.5V7a3.5 3.5 0 0 1 7 0v1.5" /></Icon>;
export const HeartIcon = ({ filled = false }: { filled?: boolean }) => (
  <Icon fill={filled ? "currentColor" : "none"}>
    <path d="M12 20S4 15.2 4 9.3A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 8 1.9C20 15.2 12 20 12 20Z" />
  </Icon>
);

/** House emblem: a V nested in an eight-petal compass rose. */
export const Emblem = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" aria-hidden="true">
    <circle cx="32" cy="32" r="30" />
    <circle cx="32" cy="32" r="14" />
    {Array.from({ length: 8 }, (_, i) => (
      <path key={i} d="M32 18c-4-4-4-9 0-14 4 5 4 10 0 14Z" transform={`rotate(${i * 45} 32 32)`} />
    ))}
    <path d="m26 26 6 13 6-13" strokeWidth="1.8" />
  </svg>
);

/** Gilt corner flourish for the gifting frame. */
export const Corner = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 260 180" className={className} fill="none" stroke="currentColor" aria-hidden="true">
    <path d="M18 9H260M18 12.5H250M18 16H240M9 18V180M12.5 18V170M16 18V160" />
    <path d="M12.5 3l3 6.5 6.5 3-6.5 3-3 6.5-3-6.5-6.5-3 6.5-3z" fill="var(--color-cream)" />
    <circle cx="12.5" cy="12.5" r="2.5" />
  </svg>
);
