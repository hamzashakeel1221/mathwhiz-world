import { expect, test } from "@playwright/test";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? "admin@example.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "";

test.describe.configure({ mode: "serial" });

test("visitor writes a review, admin approves it, it appears on the site", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "desktop", "runs once");
  test.skip(!ADMIN_PASSWORD, "ADMIN_PASSWORD not set");

  const unique = `E2E review ${Date.now()}`;

  await page.goto("/success-stories");
  await page.getByRole("button", { name: "Submit Review" }).click();
  await expect(page.getByText("Please choose a rating.")).toBeVisible();

  const fourStars = page.getByRole("radio", { name: "4 stars" });
  await page.locator("label", { has: fourStars }).click();
  await expect(fourStars).toBeChecked();
  await page.getByLabel("Your Name").fill("Playwright Parent");
  await page.getByLabel("You are (optional)").fill("Parent of a GCSE student");
  await page.getByLabel("Your Review").fill(`${unique}: clear explanations every lesson.`);
  await page.getByRole("button", { name: "Submit Review" }).click();
  await expect(page.getByRole("status")).toContainText("Thank you for your review");

  // Not public until approved.
  await page.goto("/success-stories");
  await expect(page.getByText(unique)).toHaveCount(0);

  await page.goto("/admin/login");
  await page.getByLabel("Email").fill(ADMIN_EMAIL);
  await page.getByLabel("Password").fill(ADMIN_PASSWORD);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/admin$/);

  await page.getByRole("link", { name: /Reviews/ }).click();
  await expect(page).toHaveURL(/\/admin\/reviews$/);
  const card = page.locator("li", { hasText: unique });
  await expect(card.getByText("pending", { exact: true })).toBeVisible();
  await card.getByRole("button", { name: "Approve" }).click();
  await expect(card.getByText("approved", { exact: true })).toBeVisible();

  await page.goto("/success-stories");
  await expect(page.getByText(unique)).toBeVisible();
  await expect(page.getByRole("img", { name: "Rated 4 out of 5" }).first()).toBeVisible();

  // Hide it again and it disappears from the site.
  await page.goto("/admin/reviews");
  await page
    .locator("li", { hasText: unique })
    .getByRole("button", { name: "Hide from site" })
    .click();
  await expect(
    page.locator("li", { hasText: unique }).getByText("rejected", { exact: true }),
  ).toBeVisible();
  await page.goto("/success-stories");
  await expect(page.getByText(unique)).toHaveCount(0);
});
