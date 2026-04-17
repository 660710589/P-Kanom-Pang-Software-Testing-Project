import { test, expect } from '@playwright/test';

test('TC-PAY-011: รหัสไปรษณีย์รับตัวอักษรได้และระบบยังบันทึกได้', async ({ page }) => {
  // login
  await page.goto('http://147.50.253.136/#/login');

  await page.getByRole('textbox', { name: 'อีเมล' }).fill('test_customer_01@example.com');
  await page.getByRole('textbox', { name: 'รหัสผ่าน' }).fill('password'); 
  await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();

  // ไปหน้า cart / เพิ่มข้อมูลใบกำกับภาษี
  await page.goto('http://147.50.253.136/#/cart');

  // กรอกข้อมูลฟอร์ม
  await page.getByRole('radio', { name: 'นิติบุคคล' }).check();
  await page.getByRole('textbox', { name: 'เลขประจำตัวผู้เสียภาษี' }).fill('1234567891011');
  await page.getByRole('textbox', { name: 'ชื่อบริษัท' }).fill('บริษัท ทดสอบ จำกัด');
  await page.getByRole('textbox', { name: 'อีเมล' }).fill('test_company_04@example.com');
  await page.getByRole('textbox', { name: 'เบอร์โทรศัพท์' }).fill('0812345678');

  await page.getByRole('textbox', { name: 'บ้านเลขที่' }).fill('123');
  await page.getByRole('textbox', { name: 'หมู่' }).fill('2');
  await page.getByRole('textbox', { name: 'หมู่บ้าน/อาคาร' }).fill('บ้านทดสอบ');
  await page.getByRole('textbox', { name: 'ซอย' }).fill('สุขุมวิท 1');
  await page.getByRole('textbox', { name: 'ถนน' }).fill('เพชรเกษม');

  await page.getByRole('textbox', { name: 'แขวง/ตำบล' }).fill('สนามจันทร์');
  await page.getByRole('textbox', { name: 'เขต/อำเภอ' }).fill('เมืองนครปฐม');
  await page.getByRole('textbox', { name: 'จังหวัด' }).fill('นครปฐม');

  // กรอก zip ผิด (ตัวอักษร)
  await page.getByRole('textbox', { name: 'รหัสไปรษณีย์' }).fill('บางรัก');

  await page.getByRole('radio', { name: 'สำนักงานใหญ่' }).check();

  // กดบันทึก
  await page.getByRole('button', { name: 'บันทึก' }).click();

  //  ระบบยังบันทึกได้ 
  await expect(page.getByText('กรุณากรอกตัวเลข 5 หลัก')).not.toBeVisible();
});