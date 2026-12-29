import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { projects } from "../src/content/projects";

const pages = ["/", ...projects.map(({ slug }) => `/projects/${slug}`)];

for (const path of pages) {
  test(`${path} loads cleanly and is accessible`, async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (message) => {
      if (["error", "warning"].includes(message.type())) problems.push(message.text());
    });
    page.on("pageerror", (error) => problems.push(error.message));
    page.on("request", (request) => {
      if (!request.url().startsWith("http://localhost")) problems.push(`Request to another server: ${request.url()}`);
    });

    const response = await page.goto(path, { waitUntil: "networkidle" });

    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    expect(await page.context().cookies()).toEqual([]);

    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
      .analyze();
    expect(violations.map(({ id, nodes }) => `${id}: ${nodes.map((node) => node.html).join(" ")}`)).toEqual([]);
    expect(problems).toEqual([]);
  });

  test(`${path} fits a phone that is 320 px wide`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(path);

    const { tooWide, spilling } = await page.evaluate(() => {
      const sticksOut = (inner: { left: number; right: number }, outer: { left: number; right: number }) =>
        inner.right > outer.right + 1 || inner.left < outer.left - 1;
      const screen = { left: 0, right: document.documentElement.clientWidth };
      const visible = [...document.querySelectorAll("body *")].filter((element) => element.getBoundingClientRect().width > 1);
      const show = (elements: Element[]) => elements.map((element) => element.outerHTML.slice(0, 160));

      return {
        tooWide: show(visible.filter((element) => sticksOut(element.getBoundingClientRect(), screen))),
        spilling: show(
          visible.filter((element) =>
            [...element.childNodes].some((node) => {
              if (node.nodeType !== Node.TEXT_NODE || !node.textContent?.trim()) return false;
              const text = document.createRange();
              text.selectNodeContents(node);
              return sticksOut(text.getBoundingClientRect(), element.getBoundingClientRect());
            }),
          ),
        ),
      };
    });
    expect(tooWide, "wider than the screen").toEqual([]);
    expect(spilling, "text that spills out of its box").toEqual([]);
  });
}

test("every link inside the site leads somewhere", async ({ page, request }) => {
  const links = new Set<string>();
  for (const path of pages) {
    await page.goto(path);
    const found = await page.locator("a").evaluateAll((anchors) => anchors.map((anchor) => (anchor as HTMLAnchorElement).href));
    found.filter((href) => href.startsWith("http://localhost")).forEach((href) => links.add(href));
  }
  expect(links.size).toBeGreaterThan(pages.length);

  for (const link of links) {
    const { pathname, hash } = new URL(link);
    const response = await request.get(link);
    expect(response.status(), link).toBe(200);
    if (hash) expect(await response.text(), `${pathname} has no ${hash}`).toContain(`id="${hash.slice(1)}"`);
  }
});

test("an unknown address shows the not-found page", async ({ page }) => {
  for (const path of ["/nothing-here", "/projects/nothing-here"]) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page doesn’t exist");
  }
  await page.getByRole("link", { name: "home page" }).click();
  await expect(page).toHaveURL("/#projects");
});
