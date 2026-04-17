import { test, expect } from '@playwright/test';

test('TC-ACC-002: ค้นหาชื่อลูกค้า', async ({ page }) => {
  // login
  await page.goto('http://147.50.253.136/#/account/login');

  await page.getByRole('textbox', { name: 'ชื่อผู้ใช้ฝ่ายบัญชี' }).fill('account');
  await page.getByRole('textbox', { name: 'รหัสผ่าน' }).fill('mectelaccount');
  await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();

  await expect(
    page.getByRole('heading', { name: 'ตรวจสอบการชำระเงิน' })
  ).toBeVisible();

  // ค้นหา
  const searchBox = page.getByRole('textbox', { name: 'ค้นหา...' });
  await searchBox.fill('ขนมปัง');
  await searchBox.press('Enter');
  
  const customerRow = page.getByRole('row', { name: /ขนมปัง นูเทลล่า/ });
  await expect(customerRow).toBeVisible({ timeout: 15000 });
});
