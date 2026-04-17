import { test, expect } from '@playwright/test';

test('TC-ACC-001: เปิดรายการรอตรวจสอบแล้วระบบแสดงรายการทั้งหมด', async ({ page }) => {
  // login
  await page.goto('http://147.50.253.136/#/account/login');

  // login ฝ่ายบัญชี
  await page.getByRole('textbox', { name: 'ชื่อผู้ใช้ฝ่ายบัญชี' }).fill('account');
  await page.getByRole('textbox', { name: 'รหัสผ่าน' }).fill('mectelaccount');
  await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();

  // ตรวจสอบว่าอยู่หน้า "ตรวจสอบการชำระเงิน"
  await expect(page.getByText('ตรวจสอบการชำระเงิน')).toBeVisible();

  // ตรวจสอบ column ในตาราง
  await expect(page.getByRole('columnheader', { name: 'ลูกค้า' })).toBeVisible();
  await expect(page.getByRole('columnheader', { name: 'วันที่/เวลาที่แจ้ง' })).toBeVisible();
  await expect(page.getByRole('columnheader', { name: 'ยอดชำระเงิน' })).toBeVisible();
  await expect(page.getByRole('columnheader', { name: 'ตรวจสอบ' })).toBeVisible();

  // ตรวจสอบว่ามีรายการอย่างน้อย 1 row
  const rows = page.getByRole('row');
  await expect(rows.nth(1)).toBeVisible(); // ข้าม header (row แรก)
});