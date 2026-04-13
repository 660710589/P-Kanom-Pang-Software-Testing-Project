import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('http://147.50.253.136/#/admin/login');
  const usernameInput = page.getByRole('textbox', { name: 'ชื่อผู้ใช้แอดมิน' });
  await expect(usernameInput).toBeVisible({ timeout: 10000 });
  await usernameInput.fill('admin');
  await page.getByRole('textbox', { name: 'รหัสผ่าน' }).fill('adminmectel');
  await page.getByRole('button').click();
  await page.waitForTimeout(3000);
});

test('TSC-LOGIN-01 การเข้าสู่ระบบด้วย username และ Password ที่ถูกต้อง', async ({ page }) => {
  console.log('URL after login:', page.url());
  await expect(page.getByRole('heading', { name: 'จัดการข้อมูลสินค้า' })).toBeVisible({ timeout: 15000 });
});

test('TSC-LOGIN-02 การเข้าสู่ระบบด้วย username และ Password ที่ไม่ถูกต้อง (Negative)', async ({ page }) => {
  await page.goto('http://147.50.253.136/#/admin/login');

  // ดักจับ dialog ก่อนกดปุ่ม
  let dialogMessage = '';
  page.on('dialog', async dialog => {
    dialogMessage = dialog.message();
    await dialog.accept(); // กด "ตกลง"
  });

  await page.getByRole('textbox', { name: 'ชื่อผู้ใช้แอดมิน' }).fill('admin');
  await page.getByRole('textbox', { name: 'รหัสผ่าน' }).fill('abcd');
  await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();

  await page.waitForTimeout(3000);

  // ตรวจสอบข้อความใน dialog
  expect(dialogMessage).toContain('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
});

test('TSC-ADMIN-PM-01 การเพิ่มข้อมูลสินค้าใหม่ด้วยข้อมูลที่ถูกต้องและครบถ้วน', async ({ page }) => {
  await page.getByRole('button', { name: 'เพิ่มสินค้า' }).click();
  await page.locator('form select').selectOption('lan');
  await page.getByRole('checkbox', { name: 'สินค้าแนะนำ' }).check();
  await page.getByRole('textbox').nth(1).click();
  await page.getByRole('textbox').nth(1).fill('US-9015');
  await page.getByRole('textbox').nth(2).click();
  await page.getByRole('textbox').nth(2).fill('Yamaha');
  await page.getByRole('textbox').nth(3).click();
  await page.getByRole('textbox').nth(3).fill('รายละเอียด: ตู้ Rack 6U ขนาด 60x40x32 cm.');
  await page.getByRole('textbox').nth(4).click();
  await page.getByRole('textbox').nth(4).fill('Indoor');
  await page.getByRole('combobox').filter({ hasText: /^$/ }).click();
  await page.getByRole('combobox').filter({ hasText: /^$/ }).fill('ตู้');
  await page.getByRole('spinbutton').nth(1).click();
  await page.getByRole('spinbutton').nth(1).fill('5000');
  await page.getByLabel('เลือกไฟล์').setInputFiles([]);
  await page.getByText('เลือกไฟล์', { exact: true }).click();
  await page.getByLabel('เลือกไฟล์').setInputFiles('images.jpeg');
  await page.getByRole('button', { name: 'บันทึก' }).click();
  await page.getByRole('textbox', { name: 'ค้นหา' }).click();
  await page.getByRole('textbox', { name: 'ค้นหา' }).fill('');
  await page.getByRole('textbox', { name: 'ค้นหา' }).fill('US-9015');
  await expect(page.locator('tbody')).toContainText('US-9015');
  await expect(page.locator('tbody')).toContainText('รายละเอียด: ตู้ Rack 6U ขนาด 60x40x32 cm.');
  await expect(page.locator('tbody')).toContainText('lan');
  await expect(page.locator('tbody')).toContainText('5,000');
  await expect(page.locator('tbody')).toContainText('1');
  await expect(page.locator('tbody')).toContainText('★');
});

test('TSC-ADMIN-PM-02 การเพิ่มข้อมูลสินค้าโดยไม่กรอกข้อมูลทั้งหมด (Negative)', async ({ page }) => {
  await page.getByRole('button', { name: 'เพิ่มสินค้า' }).click();
  await page.getByRole('button', { name: 'บันทึก' }).click();

  // ตรวจสอบว่า select ยังอยู่หน้าเดิม (modal ยังเปิดอยู่)
  await expect(page.locator('.ad-modal-overlay')).toBeVisible();

  // ตรวจสอบ HTML5 required validation บน select
  const select = page.locator('form select').first();
  const validationMessage = await select.evaluate(el => el.validationMessage);
  console.log('Validation message:', validationMessage);
  expect(validationMessage).not.toBe('');
});

test('TCS-ADMIN-PM-15 การค้นหาสินค้าด้วย SKU หรือชื่อสินค้าที่มีในระบบ', async ({ page }) => {
  await page.getByRole('textbox', { name: 'ค้นหา' }).click();
  await page.getByRole('textbox', { name: 'ค้นหา' }).fill('UT650EG');
  await expect(page.locator('tbody')).toContainText('UT650EG');
  await expect(page.locator('tbody')).toContainText('Line Interactive 300VA / 360W');
});

test('TCS-ADMIN-PM-16 การค้นหาสินค้าด้วย SKU หรือชื่อสินค้าแล้วไม่พบ (Negative)', async ({ page }) => {
  await page.getByRole('textbox', { name: 'ค้นหา' }).click();
  await page.getByRole('textbox', { name: 'ค้นหา' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'ค้นหา' }).fill('สีน้ำ');
  await expect(page.locator('tbody tr')).toHaveCount(0);
});

test('TCS-ADMIN-PM-18 การกรองสินค้าตามหมวดหมู่ (Dropdown)', async ({ page }) => {
  await page.locator('.ad-select').selectOption('rack');
  await page.waitForTimeout(1500);

  // ตรวจสอบว่ามีสินค้าขึ้น
  await expect(page.locator('tbody tr')).not.toHaveCount(0);

  // ตรวจสอบว่าไม่มีหมวดอื่นปนอยู่
  await expect(page.locator('tbody')).not.toContainText('lan');
  await expect(page.locator('tbody')).not.toContainText('fiber');
  await expect(page.locator('tbody')).not.toContainText('ups');

  // ตรวจสอบว่ามีหมวด rack แสดงอยู่
  await expect(page.locator('tbody')).toContainText('rack');
});

