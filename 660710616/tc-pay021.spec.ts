import { test, expect } from '@playwright/test';

test('TC-PAY-021: กรอกข้อมูลครบและอัปโหลด Slip สำเร็จแล้วระบบบันทึกการแจ้งชำระเงินสำเร็จ', async ({ page }) => {
  // login
  await page.goto('http://147.50.253.136/#/login');

  await page.getByRole('textbox', { name: 'อีเมล' }).fill('test_customer_01@example.com');
  await page.getByRole('textbox', { name: 'รหัสผ่าน' }).fill('password'); // ใส่จริงตอนใช้งาน
  await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();

  // ไปหน้า payment
  await page.goto('http://147.50.253.136/#/payment');

  // เลือกธนาคาร
  await page.getByRole('combobox', { name: 'ธนาคาร' }).selectOption({ label: 'ธนาคารกสิกรไทย' });

  // เลือกวันที่โอน
  await page.getByRole('textbox', { name: 'วันที่โอน' }).fill('04/04/2026');

  // เลือกเวลาโอน
  await page.getByRole('textbox', { name: 'เวลาโอน' }).fill('14:30');

  // ตรวจสอบจำนวนเงิน (auto)
  await expect(page.getByText('7,836.15')).toBeVisible();

  // กรอกที่อยู่
  await page.getByRole('textbox', { name: 'ที่อยู่จัดส่ง' }).fill(
    '123 หมู่ 2 ซอยสุขุมวิท 1 ถนนเพชรเกษม แขวงสนามจันทร์ เขตเมืองนครปฐม จังหวัดนครปฐม 73000'
  );

  // upload slip 
  await page.locator('input[type="file"]').setInputFiles('tests/assets/test.png');

  // submit
  await page.getByRole('button', { name: 'ยืนยันการแจ้งชำระเงิน' }).click();

  // ตรวจสอบ popup
  await expect(
    page.getByText('ส่งข้อมูลการแจ้งชำระเงินเรียบร้อย เจ้าหน้าที่จะอัพเดตสถานการณ์ส่งผ่านทางอีเมล')
  ).toBeVisible();

  // กด OK
  await page.getByRole('button', { name: 'OK' }).click();
});