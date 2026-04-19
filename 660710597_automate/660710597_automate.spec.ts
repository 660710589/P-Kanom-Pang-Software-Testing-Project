import { test, expect } from '@playwright/test';


test.describe('Positive Cases', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('http://147.50.253.136/#/admin/login');
        await page.getByRole('textbox', { name: 'ชื่อผู้ใช้แอดมิน' }).fill('admin');
        await page.getByRole('textbox', { name: 'รหัสผ่าน' }).fill('adminmectel');
        await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();
    });

    test('TC-DEL-001: Delete Notice', async ({ page }) => {
        await page.getByRole('button', { name: 'ลบ' }).first().click();
        page.once('dialog', async dialog => {
            expect(dialog.message()).toContain('ต้องการลบสินค้านี้?');

        });
    });

    test('TC-SCH-001: SKU Search ', async ({ page }) => {
        await page.getByRole('textbox', { name: 'ค้นหา' }).click();
        await page.getByRole('textbox', { name: 'ค้นหา' }).fill('TEST-001');
        await expect(page.getByText('TEST-001')).toBeVisible();
    });

    test('TC-SCH-003: Name Search ', async ({ page }) => {
        await page.getByRole('textbox', { name: 'ค้นหา' }).click();
        await page.getByRole('textbox', { name: 'ค้นหา' }).fill('Line Interactive 300VA / 360W');
        await expect(page.getByText('Line Interactive 300VA / 360W')).toBeVisible();
    });

    test('TC-SCH-005: Filter Search UPS ', async ({ page }) => {
        await page.getByRole('combobox').selectOption('ups');
        await expect(page.getByRole('cell', { name: 'ups' }).first()).toBeVisible();
    });

    test('TC-SCH-006: Recommended Search ', async ({ page }) => {
        await page.getByRole('combobox').selectOption('recommended');
        await expect(page.locator('text=★').first()).toBeVisible();
    });

})


test.describe('Negative Cases', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('http://147.50.253.136/#/admin/login');
        await page.getByRole('textbox', { name: 'ชื่อผู้ใช้แอดมิน' }).fill('admin');
        await page.getByRole('textbox', { name: 'รหัสผ่าน' }).fill('adminmectel');
        await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();
    });

    test('TC-ADD-001: Empty Add', async ({ page }) => {
        await page.getByRole('button', { name: 'เพิ่มสินค้า' }).click();
        await page.getByRole('button', { name: 'บันทึก' }).click();
        page.once('dialog', async dialog => {
            expect(dialog.message()).toContain('Please select an item in the list.');

        });
    });

    test('TC-ADD-002: Empty SKU Add', async ({ page }) => {
        await page.getByRole('button', { name: 'เพิ่มสินค้า' }).click();
        await page.locator('form select').selectOption('lan');
        await page.getByRole('textbox').nth(2).fill('TEST');
        await page.getByRole('textbox').nth(3).fill('test2');
        await page.getByRole('textbox').nth(4).fill('Test');
        await page.getByRole('combobox').filter({ hasText: /^$/ }).fill('box');
        await page.getByRole('spinbutton').nth(1).fill('200');
        await page.getByRole('button', { name: 'บันทึก' }).click();
        page.once('dialog', async dialog => {
            expect(dialog.message()).toContain('Please fill out this field.');

        });
    });
    test('TC-DEL-003: Cancel Delete ', async ({ page }) => {
        await page.getByRole('button', { name: 'ลบ' }).first().click();
        page.once('dialog', async dialog => {
            expect(dialog.message()).toContain('ต้องการลบสินค้านี้?');
            dialog.dismiss();
        });
    });
    test('TC-SCH-002: Empty SKU Search ', async ({ page }) => {
        await page.getByRole('textbox', { name: 'ค้นหา' }).click();
        await page.getByRole('textbox', { name: 'ค้นหา' }).fill('TEST-000');
        await expect(page.getByText('TEST-000')).not.toBeVisible();
    });

    test('TC-SCH-004: Empty Name Search ', async ({ page }) => {
        await page.getByRole('textbox', { name: 'ค้นหา' }).click();
        await page.getByRole('textbox', { name: 'ค้นหา' }).fill('Line Interactive 400VA / 360W');
        await expect(page.getByText('Line Interactive 400VA / 360W')).not.toBeVisible();
    });
})