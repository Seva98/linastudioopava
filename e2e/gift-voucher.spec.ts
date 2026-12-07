import { expect, test } from "@playwright/test";

test("the gift voucher opens on arrival and remains available from the top bar", async ({ page }) => {
  await page.goto("/studio");

  const trigger = page.getByRole("button", { name: "Dárkové poukázky" });
  const dialog = page.getByRole("dialog", { name: "Dárkové poukázky" });
  const close = dialog.getByRole("button", { name: "Zavřít nabídku dárkových poukázek" });
  const artwork = dialog.getByRole("img", { name: /Vzor dárkového poukazu/ });

  await expect(dialog).toBeVisible();
  await expect(close).toBeFocused();
  await expect(artwork).toBeVisible();
  await expect.poll(() => artwork.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(1748);
  await expect(dialog.getByRole("link", { name: "Zeptat se na poukaz" })).toHaveAttribute(
    "href",
    "mailto:info@linastudioopava.cz?subject=D%C3%A1rkov%C3%BD%20poukaz",
  );

  await close.click();
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();

  await page.reload();
  await expect(dialog).toBeHidden();
  await trigger.click();
  await expect(dialog).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();

  await trigger.click();
  await expect(dialog).toBeVisible();
  await page.mouse.click(4, 4);
  await expect(dialog).toBeHidden();

  await page.goto("/cenik");
  await expect(trigger).toBeVisible();
  await expect(dialog).toBeHidden();
});
