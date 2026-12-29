import { expect, test } from "@playwright/test";
import { projects } from "../src/content/projects";
import { site } from "../src/content/site";

const pages = ["/", ...projects.map(({ slug }) => `/projects/${slug}`)];

test("only public code is linked", async ({ page }) => {
  const allowed = [site.links.github, ...projects.flatMap(({ code }) => (code.access === "public" ? [code.url] : []))];
  const linked = new Set<string>();

  for (const path of pages) {
    await page.goto(path);
    const found = await page.locator('a[href*="github.com"]').evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute("href")!));
    found.forEach((href) => linked.add(href));
  }

  expect([...linked].sort()).toEqual([...allowed].sort());
});

for (const { slug, name, team, breaks } of projects) {
  test(`${name} says who built it and where it breaks`, async ({ page }) => {
    await page.goto(`/projects/${slug}`);

    if (team.kind === "team") {
      await expect(page.getByText("In a team of")).toBeVisible();
      await expect(page.getByText(team.myPart)).toBeVisible();
    } else {
      const builtBy = {
        yes: "On my own, with an AI coding assistant",
        "a little": "On my own, with a little help from an AI coding assistant",
        no: "On my own",
      }[team.aiAssistant];
      await expect(page.getByText(builtBy, { exact: true })).toBeVisible();
    }

    await expect(page.getByRole("heading", { name: "Where it breaks" })).toBeVisible();
    for (const limit of breaks) await expect(page.getByText(limit)).toBeVisible();
  });
}

test("the footer shows a contact link only if it has a value", async ({ page }) => {
  const { github, linkedin, email, resume } = site.links;
  const expected = [email && `mailto:${email}`, linkedin, github, resume].filter(Boolean);

  await page.goto("/");
  const shown = await page.getByRole("contentinfo").getByRole("link").evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute("href")));
  expect(shown).toEqual(expected);
});

test("search engines and chats get what they need", async ({ page, request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const path of pages) expect(sitemap).toContain(`${path}</loc>`);

  const titles = new Set<string>();
  for (const path of pages) {
    await page.goto(path);
    titles.add(await page.title());
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{40,}/);
    const image = await page.locator('meta[property="og:image"]').getAttribute("content");
    const { pathname, search } = new URL(image!);
    const response = await request.get(pathname + search);
    expect(response.headers()["content-type"]).toBe("image/png");
  }
  expect(titles.size).toBe(pages.length);
});

test("responses carry the security headers", async ({ request }) => {
  const headers = (await request.get("/")).headers();
  expect(headers["content-security-policy"]).toContain("default-src 'self'");
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-powered-by"]).toBeUndefined();
});
