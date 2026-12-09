import { expect, test } from "@playwright/test";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? "admin@example.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "";

// One flow on one project: send a message, then find and handle it in the admin inbox.
test.describe.configure({ mode: "serial" });

test("visitor sends a message and the admin sees it", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "runs once");
  test.skip(!ADMIN_PASSWORD, "ADMIN_PASSWORD not set");

  const unique = `E2E ${Date.now()}`;

  await page.goto("/contact");
  // Client sees field errors first.
  await page.getByRole("button", { name: "Send Message" }).click();
  await expect(page.getByText("Please enter your name.")).toBeVisible();

  await page.getByLabel("Your Name").fill("Playwright Parent");
  await page.getByLabel("Your Email").fill("parent@example.com");
  await page.getByLabel("Select Your Interest").selectOption("free-trial");
  await page.getByLabel("Your Message").fill(`${unique}: Year 9 IGCSE, needs help with algebra.`);
  await page.getByRole("button", { name: "Send Message" }).click();
  await expect(page.getByRole("status")).toContainText("Thank you");

  // Wrong password is refused.
  await page.goto("/admin/login");
  await page.getByLabel("Email").fill(ADMIN_EMAIL);
  await page.getByLabel("Password").fill("definitely-wrong");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByText("Incorrect email or password.")).toBeVisible();

  await page.getByLabel("Password").fill(ADMIN_PASSWORD);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/admin$/);

  const card = page.locator("li", { hasText: unique });
  await expect(card).toBeVisible();
  await card.getByRole("button", { name: "Mark contacted" }).click();
  await expect(card.getByText("contacted", { exact: true })).toBeVisible();

  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page).toHaveURL(/\/admin\/login$/);
});
