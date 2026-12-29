import { expect, test, type Page } from "@playwright/test";
import { recoveries } from "../src/components/figures/recovery-bands";
import { projects } from "../src/content/projects";

const replay = (page: Page) => page.getByRole("button", { name: "Replay" });
const running = (page: Page) => page.evaluate(() => document.getAnimations().filter((animation) => animation.playState === "running").length);

/** Fails for an animation that never ends. */
const skipToEnd = (page: Page) => page.evaluate(() => document.getAnimations().forEach((animation) => animation.finish()));

async function expectAllBands(page: Page) {
  const bands = page.locator(".band");
  await expect(bands).toHaveCount(recoveries.length);
  for (const [index, { failure, seconds, fix }] of recoveries.entries()) {
    await expect(bands.nth(index)).toContainText(failure);
    await expect(bands.nth(index)).toContainText(`${seconds} s`);
    await expect(bands.nth(index)).toContainText(fix);
  }
}

test("orange is drawn to scale", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const widths = await page.locator(".band-failing").evaluateAll((parts) => parts.map((part) => part.getBoundingClientRect().width));
  const perSecond = widths.map((width, index) => width / recoveries[index].seconds);
  for (const value of perSecond) expect(value / perSecond[0]).toBeCloseTo(1, 1);
});

test("the bands move once and can be replayed", async ({ page }) => {
  await page.goto("/");
  await expectAllBands(page);
  await skipToEnd(page);
  expect(await running(page)).toBe(0);

  await replay(page).click();
  expect(await running(page)).toBeGreaterThan(0);
  await skipToEnd(page);
  expect(await running(page)).toBe(0);
});

test("nothing moves for people who switched motion off", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  await expect(replay(page)).toBeHidden();
  await expectAllBands(page);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the home page is complete", async ({ page }) => {
    await page.goto("/");
    await expectAllBands(page);
    await expect(replay(page)).toBeHidden();
    await expect(page.getByRole("link", { name: "Read the case study" })).toHaveCount(projects.length);
    await page.getByRole("link", { name: "Read the case study of RedDrop" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("RedDrop");
  });
});

test("the keyboard reaches the content directly", async ({ page, isMobile }) => {
  test.skip(isMobile, "Phones have no Tab key");
  await page.goto("/projects/mednexus");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page.locator("#content")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "med-nexus-pi.vercel.app" })).toBeFocused();
});
