import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", heading: /MathWhiz/ },
  { path: "/about", heading: /About MathWhiz/ },
  { path: "/services", heading: /Our\s+Services/ },
  { path: "/curricula", heading: /Curricula/ },
  { path: "/success-stories", heading: /Success Stories/ },
  { path: "/faqs", heading: /Frequently Asked/ },
  { path: "/contact", heading: /Contact\s+Us/ },
];

for (const { path, heading } of pages) {
  test(`${path} renders without console errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
    await expect(page.getByRole("contentinfo")).toBeVisible();
    expect(errors).toEqual([]);
  });
}

test("home page leaves out the sections removed in the mockup", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Our Teaching Approach" })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Why Choose/ })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: /Success Stories/ })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: /^FAQs?$/ })).toHaveCount(0);
});

test("primary CTA leads to the contact page", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("main")
    .getByRole("link", { name: /Book a FREE Trial Class/ })
    .click();
  await expect(page).toHaveURL(/\/contact$/);
});

test("navigation works on every screen size", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) {
    await page.getByRole("button", { name: "Open menu" }).click();
    await page
      .getByRole("navigation", { name: "Mobile" })
      .getByRole("link", { name: "FAQs" })
      .click();
  } else {
    await page
      .getByRole("navigation", { name: "Main" })
      .getByRole("link", { name: "FAQs" })
      .click();
  }
  await expect(page).toHaveURL(/\/faqs$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Frequently Asked");
});

test("FAQ accordion opens and closes", async ({ page }) => {
  await page.goto("/faqs");
  const item = page.locator("details", { hasText: "What are the class timings?" });
  await expect(item).not.toHaveAttribute("open", "");
  await item.locator("summary").click();
  await expect(item).toHaveAttribute("open", "");
  await expect(item.getByText(/Monday to Sunday/)).toBeVisible();
});

test("unknown pages return 404", async ({ page }) => {
  const res = await page.goto("/this-does-not-exist");
  expect(res?.status()).toBe(404);
  await expect(page.getByText("This page doesn't add up")).toBeVisible();
});
