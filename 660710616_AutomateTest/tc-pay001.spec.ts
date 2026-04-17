import { test, expect } from "@playwright/test";

test.describe("Positive Cases", () => {
  test("TC-PAY-001: เปิดหน้าชำระเงินและยอดสุทธิถูกต้อง", async ({ page }) => {
    await page.goto("http://147.50.253.136/");

    // login
    await page.getByRole("link", { name: "เข้าสู่ระบบ" }).click();
    await page
      .getByRole("textbox", { name: "อีเมล" })
      .fill("vworwan@gmail.com");
    await page
      .getByRole("textbox", { name: "รหัสผ่าน" })
      .fill("whoispkanompang");
    await page.getByRole("button", { name: "เข้าสู่ระบบ" }).click();

    // product 1
    await page.getByText("Smart Hybrid Light Fixed Bullet").first().click();
    await page.getByRole("button", { name: "สั่งซื้อสินค้า" }).click();
    await page.goto("http://147.50.253.136/");

    // product 2
    await page
      .locator("text=CAT 6 UTP [250 MHz] w/Cross Filler, 23 AWG")
      .first()
      .click();
    await page.getByRole("button", { name: "สั่งซื้อสินค้า" }).click();
    await page.goto("http://147.50.253.136/");

    // product 3
    await page.locator("text=1.25G SFP").first().click();
    await page.getByRole("button", { name: "สั่งซื้อสินค้า" }).click();
    await page.goto("http://147.50.253.136/");

    // product 4
    await page.getByRole("button", { name: "2" }).click();
    await page.locator("text=Fiber Optic 4 Core Multimode").first().click();
    // total 5 pcs
    await page.getByRole("button", { name: "เพิ่มจำนวน" }).click();
    await page.getByRole("button", { name: "เพิ่มจำนวน" }).click();
    await page.getByRole("button", { name: "เพิ่มจำนวน" }).click();
    await page.getByRole("button", { name: "เพิ่มจำนวน" }).click();

    await page.getByRole("button", { name: "สั่งซื้อสินค้า" }).click();

    // cart
    await page.getByRole("link", { name: "ตะกร้าสินค้า" }).click();
    await page.getByRole("checkbox", { name: "เลือกทั้งหมด" }).check();

    // checkout
    await page.getByRole("button", { name: "ดำเนินการสั่งซื้อ" }).click();

    // assert payment page
    await expect(page).toHaveURL(/payment|checkout/);

   // assert summary
await expect(
  page.getByText("ยอดรวม", { exact: true }).locator("..")
).toContainText("7,550.00");

await expect(
  page.getByText("ส่วนลด", { exact: true }).locator("..")
).toContainText("226.50");

await expect(
  page.getByText("VAT 7%", { exact: true }).locator("..")
).toContainText("512.65");

await expect(
  page.getByText("ยอดสุทธิที่ต้องโอน", { exact: true }).locator("..")
).toContainText("7,836.15");
  });
});
