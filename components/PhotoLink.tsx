import Link from "next/link";

/** Makes the whole photo it sits in clickable. The parent must be positioned. */
export function PhotoLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="photo-link" aria-label={`Discover ${label}`}>
      <span className="photo-cue">Discover {label}</span>
    </Link>
  );
}
