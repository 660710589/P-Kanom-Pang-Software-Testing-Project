import { test, expect } from '@playwright/test';

test('TC-ACC-001: เปิดรายการรอตรวจสอบแล้วระบบแสดงรายการทั้งหมด', async ({ page }) => {
  // login
  await page.goto('http://147.50.253.136/#/account/login');

  // login ฝ่ายบัญชี
  await page.getByRole('textbox', { name: 'ชื่อผู้ใช้ฝ่ายบัญชี' }).fill('account');
  await page.getByRole('textbox', { name: 'รหัสผ่าน' }).fill('mectelaccount');
  await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();

  // ตรวจสอบว่าอยู่หน้า "ตรวจสอบการชำระเงิน"
  await expect(
  page.getByRole('heading', { name: 'ตรวจสอบการชำระเงิน' })
).toBeVisible();

  // ตรวจสอบว่ามีรายการอย่างน้อย 1 row
  const rows = page.getByRole('row');
  await expect(rows.nth(1)).toBeVisible(); 
});
