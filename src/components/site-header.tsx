import Link from "next/link";
import { site } from "@/content/site";

const sections = [
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 px-gutter pt-8 font-sans text-label">
      <Link href="/" className="font-semibold no-underline hover:underline">
        {site.name}
      </Link>
      <nav aria-label="Main">
        <ul className="flex gap-5 sm:gap-7">
          {sections.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className="py-2 no-underline hover:underline">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
