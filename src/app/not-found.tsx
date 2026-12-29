import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="px-gutter pt-20 md:pt-28">
      <h1 className="text-display">This page doesn’t exist</h1>
      <p className="mt-8 max-w-[38rem] text-lead">
        The address may have a typing mistake, or the page has moved. All projects are listed on the{" "}
        <Link href="/#projects" className="text-working">
          home page
        </Link>
        .
      </p>
    </div>
  );
}
