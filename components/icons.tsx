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
  <svg viewBox="0 0 160 160" className={className} fill="none" stroke="currentColor" aria-hidden="true">
    <path d="M160 14H44A30 30 0 0 1 14 44V160M160 20H50A30 30 0 0 1 20 50V160" />
    <path d="M14 14c9 0 14 5 14 14-9 0-14-5-14-14ZM14 4v20M4 14h20" />
  </svg>
);
