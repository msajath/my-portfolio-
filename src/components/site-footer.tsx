import { site } from "@/content/site";

export function SiteFooter() {
  const { github, linkedin, email, resume } = site.links;

  const links = [
    email && { label: "Email", text: <Email address={email} />, href: `mailto:${email}` },
    linkedin && { label: "LinkedIn", text: shorten(linkedin), href: linkedin },
    { label: "GitHub", text: shorten(github), href: github },
    resume && { label: "Resume", text: "Open the PDF", href: resume },
  ].filter((link) => link !== null && link !== "");

  return (
    <footer id="contact" className="mt-32 bg-working px-gutter py-20 text-paper md:mt-44 md:py-28">
      <h2 className="max-w-[18ch] text-heading">I’m looking for an internship or first job</h2>
      <dl className="mt-12 grid gap-x-12 gap-y-8 font-sans sm:grid-cols-2 lg:flex lg:flex-wrap">
        {links.map(({ label, text, href }) => (
          <div key={label}>
            <dt className="text-label">{label}</dt>
            <dd className="mt-1">
              <a href={href} className="text-sub font-semibold wrap-anywhere">
                {text}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </footer>
  );
}

/** A long address may break onto a new line before the @, not in the middle of a word. */
function Email({ address }: { address: string }) {
  const [name, domain] = address.split("@");
  return (
    <>
      {name}
      <wbr />@{domain}
    </>
  );
}

/** "https://github.com/msajath" becomes "github.com/msajath" */
function shorten(url: string) {
  return url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");
}
