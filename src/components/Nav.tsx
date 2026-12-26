import Link from "next/link";
import { site } from "@/data/site";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg">
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="font-semibold">{site.name}</Link>
        <div className="flex gap-5 text-[0.95rem] text-soft sm:gap-7">
          <Link href="/#work" className="transition-colors hover:text-ink">Work</Link>
          <Link href="/#skills" className="transition-colors hover:text-ink">Skills</Link>
          <Link href="/#contact" className="transition-colors hover:text-ink">Contact</Link>
        </div>
      </nav>
    </header>
  );
}
