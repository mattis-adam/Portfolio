import { expect, test } from "@playwright/test";

test("on navigue de l'accueil à une étude de cas", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("navigation", { name: "Navigation principale" })).toBeVisible();
  await page.getByRole("link", { name: "Lire l'étude de cas →" }).first().click();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("le formulaire de contact affiche les erreurs", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Envoyer" }).click();
  await expect(page.getByText("Ton nom est trop court.")).toBeVisible();
});
