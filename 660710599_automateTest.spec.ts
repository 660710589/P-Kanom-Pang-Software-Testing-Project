import { test, expect } from '@playwright/test';

test.describe('Positive Cases', () => {
    test('TCS-PRODUCT-001: LAN (UTP) system filter', async ({ page }) => {
        await page.goto('http://147.50.253.136/');
        await page.getByRole('button', { name: 'ทั้งหมด' }).click();
        await page.getByText('LAN (UTP) System').click();
        await expect(page.getByRole('heading', { name: 'LAN (UTP) System' })).toBeVisible();
    });

    test('TCS-PRODUCT-002: Fiber optic system filter', async ({ page }) => {
        await page.goto('http://147.50.253.136/');
        await page.getByRole('button', { name: 'ทั้งหมด' }).click();
        await page.getByText('FIBER OPTIC System').click();
        await expect(page.getByRole('heading', { name: 'FIBER OPTIC System' })).toBeVisible();
    });

    test('TCS-PRODUCT-003: Rack filter', async ({ page }) => {
        await page.goto('http://147.50.253.136/');
        await page.getByRole('button', { name: 'ทั้งหมด' }).click();
        await page.getByText('GERMANY RACK').click();
        await expect(page.getByRole('heading', { name: 'GERMANY RACK' })).toBeVisible();
    });

    test('TCS-PRODUCT-004: Networking system filter', async ({ page }) => {
        await page.goto('http://147.50.253.136/');
        await page.getByRole('button', { name: 'ทั้งหมด' }).click();
        await page.getByText('NETWORKING System').click();
        await expect(page.getByRole('heading', { name: 'NETWORKING System' })).toBeVisible();
    });

    test('TCS-PRODUCT-005: CCTV filter', async ({ page }) => {
        await page.goto('http://147.50.253.136/');
        await page.getByRole('button', { name: 'ทั้งหมด' }).click();
        await page.getByText('CCTV').click();
        await expect(page.getByRole('heading', { name: 'CCTV' })).toBeVisible();
    });

    test('TCS-PRODUCT-006: Harddisk filter', async ({ page }) => {
        await page.goto('http://147.50.253.136/');
        await page.getByRole('button', { name: 'ทั้งหมด' }).click();
        await page.getByText('HARDDISK').click();
        await expect(page.getByRole('heading', { name: 'HARDDISK' })).toBeVisible();
    });

    test('TCS-PRODUCT-007: UPS filter', async ({ page }) => {
        await page.goto('http://147.50.253.136/');
        await page.getByRole('button', { name: 'ทั้งหมด' }).click();
        await page.getByText('UPS').click();
        await expect(page.getByRole('heading', { name: 'UPS' })).toBeVisible();
    });

    test('TCS-PRODUCT-008: Recommend filter', async ({ page }) => {
        await page.goto('http://147.50.253.136/');
        await page.getByRole('button', { name: 'ทั้งหมด' }).click();
        await page.locator('.dd-item', { hasText: 'สินค้าแนะนำ' }).click();
        await expect(page.getByRole('heading', { name: 'สินค้าแนะนำ' })).toBeVisible();
    });

    test('TCS-PRODUCT-009: All filter', async ({ page }) => {
        await page.goto('http://147.50.253.136/');
        await page.getByRole('button', { name: 'ทั้งหมด' }).click();
        await page.getByText('สินค้าทั้งหมด').click();
        await expect(page.getByRole('heading', { name: 'สินค้าทั้งหมด' })).toBeVisible();
    });

    test('TCS-PRODUCT-010: Searching available Item', async ({ page }) => {
        await page.goto('http://147.50.253.136/');
        await page.getByRole('textbox', { name: 'ค้นหาสินค้าที่ต้องการที่นี่' }).click();
        await page.getByRole('textbox', { name: 'ค้นหาสินค้าที่ต้องการที่นี่' }).fill('CAT 6 UTP [250 MHz] w/Cross Filler, 24 AWG, CM, UL ( 305 m. / 1 box ) - Blue');
        await expect(page.getByRole('link', { name: 'CAT 6 UTP [250 MHz] w/Cross' })).toBeVisible();
    });

    test('TCS-PRODUCT-013: Add item to cart', async ({ page }) => {
        await page.goto('http://147.50.253.136/');
        await page.getByRole('link', { name: 'SKYHAWK HDD 1TB 5400RPM' }).click();
        await page.getByRole('button', { name: 'หยิบใส่ตะกร้า' }).click();
        await expect(page.locator('.badge')).toHaveText('1');

        await page.getByRole('link', { name: 'ตะกร้าสินค้า' }).click();
        await expect(page).toHaveURL('http://147.50.253.136/#/cart');
    });

    test.describe('TCS-PRODUCT-014: Remove item from cart', () => {
        test.beforeEach(async ({ page }) => {
            await page.goto('http://147.50.253.136/');
            await page.getByRole('link', { name: 'SKYHAWK HDD 1TB 5400RPM' }).click();
            await page.getByRole('button', { name: 'หยิบใส่ตะกร้า' }).click();
            await page.goto('http://147.50.253.136/');
        });

        test('TCS-PRODUCT-014: Remove item from cart', async ({ page }) => {
            await page.getByRole('link', { name: 'ตะกร้าสินค้า' }).click();
            await expect(page.getByText('Internal HDDSKYHAWK HDD 1TB 5400RPM1,650.00 บาท−+')).toBeVisible();

            await page.getByRole('button').filter({ hasText: /^$/ }).click();
            await expect(page.locator('.badge')).toBeHidden();
        });
    });

    test('TCS-PRODUCT-025: Ordering with login', async ({ page }) => {
            await page.goto('http://147.50.253.136/');
            await page.getByRole('link', { name: 'เข้าสู่ระบบ' }).click();
            await page.getByRole('textbox', { name: 'อีเมล' }).click();
            await page.getByRole('textbox', { name: 'อีเมล' }).fill('zen33165@gmail.com');
            await page.getByRole('textbox', { name: 'รหัสผ่าน' }).click();
            await page.getByRole('textbox', { name: 'รหัสผ่าน' }).fill('TesterZen123');
            await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();
            await page.getByRole('textbox', { name: 'ค้นหาสินค้าที่ต้องการที่นี่' }).click();
            await page.getByRole('textbox', { name: 'ค้นหาสินค้าที่ต้องการที่นี่' }).fill('SKYHAWK HDD 1TB 5400RPM');
            await page.getByRole('link', { name: 'SKYHAWK HDD 1TB 5400RPM' }).click();
            await page.getByRole('button', { name: 'หยิบใส่ตะกร้า' }).click();
            await page.getByRole('link', { name: 'ตะกร้าสินค้า' }).click();
            await page.getByRole('checkbox').nth(1).check();
            await page.getByRole('button', { name: 'ดำเนินการสั่งซื้อ' }).click();

            await expect(page).toHaveURL('http://147.50.253.136/#/payment');
    });

    test('TCS-PRODUCT-029', async ({ page }) => {
        await page.goto('http://147.50.253.136/#/');
        await page.getByRole('link', { name: 'เข้าสู่ระบบ' }).click();
        await page.getByRole('textbox', { name: 'อีเมล' }).click();
        await page.getByRole('textbox', { name: 'อีเมล' }).fill('zen33165@gmail.com');
        await page.getByRole('textbox', { name: 'รหัสผ่าน' }).click();
        await page.getByRole('textbox', { name: 'รหัสผ่าน' }).fill('TesterZen123');
        await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();
        await page.getByRole('textbox', { name: 'ค้นหาสินค้าที่ต้องการที่นี่' }).click();
        await page.getByRole('textbox', { name: 'ค้นหาสินค้าที่ต้องการที่นี่' }).fill('CAT 6 UTP [250 MHz] w/Cross Filler, 24 AWG, CM, UL ( 305 m. / 1 box ) - Blue');
        await page.getByRole('link', { name: 'CAT 6 UTP [250 MHz] w/Cross' }).click();
        await page.getByRole('button', { name: 'หยิบใส่ตะกร้า' }).click();
        await page.getByRole('link', { name: 'ตะกร้าสินค้า' }).click();
        await page.getByRole('checkbox').nth(1).check();
        await page.getByRole('button', { name: 'ขอใบเสนอราคา' }).click();
        await page.getByRole('textbox', { name: 'ชื่อจริง' }).click();
        await page.getByRole('textbox', { name: 'ชื่อจริง' }).fill('ปรีดี');
        await page.getByRole('textbox', { name: 'นามสกุล' }).click();
        await page.getByRole('textbox', { name: 'นามสกุล' }).fill('พนมยงต์');
        await page.getByRole('textbox', { name: '08x-xxx-xxxx' }).click();
        await page.getByRole('textbox', { name: '08x-xxx-xxxx' }).fill('0684567890');
        await page.getByRole('textbox', { name: 'example@mail.com' }).click();
        await page.getByRole('textbox', { name: 'example@mail.com' }).fill('predee@gmail.com');
        await page.getByRole('textbox', { name: 'ระบุชื่อบริษัท' }).click();
        await page.getByRole('textbox', { name: 'ระบุชื่อบริษัท' }).fill('Silpakorn University');
        await page.getByRole('textbox', { name: 'เช่น เดินสาย LAN อาคาร A' }).click();
        await page.getByRole('textbox', { name: 'เช่น เดินสาย LAN อาคาร A' }).fill('KrongKran');
        await page.getByRole('textbox', { name: 'ที่อยู่สำหรับออกใบเสนอราคา' }).click();
        await page.getByRole('textbox', { name: 'ที่อยู่สำหรับออกใบเสนอราคา' }).fill('100/10 หมู่บ้าน อ.ไทรน้อย ต.ไทรใหญ่ จ.นนทบุรี 11150');
        
        await page.once('dialog', async dialog => {
            await expect(dialog.message()).toBe('ส่งคำขอเรียบร้อยแล้ว');
            await dialog.dismiss();
        });
    });
});

test.describe('Negative Cases', () => {
    test('TCS-PRODUCT-011: Searching for unavailable item', async ({ page }) => {
        await page.goto('http://147.50.253.136/');
        await page.getByRole('textbox', { name: 'ค้นหาสินค้าที่ต้องการที่นี่' }).click();
        await page.getByRole('textbox', { name: 'ค้นหาสินค้าที่ต้องการที่นี่' }).fill('CAT 7E');
        await expect(page.getByText('ไม่พบสินค้า')).toBeVisible();
    });

    test.describe('TCS-PRODUCT-024: Ordering without login', () => {
        test.beforeEach(async ({ page }) => {
            await page.goto('http://147.50.253.136/');
            await page.getByRole('link', { name: 'SKYHAWK HDD 1TB 5400RPM' }).click();
            await page.getByRole('button', { name: 'หยิบใส่ตะกร้า' }).click();
            await page.goto('http://147.50.253.136/');
        });

        test('TCS-PRODUCT-024: Ordering without login', async ({ page }) => {
            await page.getByRole('link', { name: 'ตะกร้าสินค้า' }).click();
            await expect(page.getByText('Internal HDDSKYHAWK HDD 1TB 5400RPM1,650.00 บาท−+')).toBeVisible();
            await page.locator('.cell').first().click();
            await page.once('dialog', async dialog => {
                await expect(dialog.message()).toBe('กรุณาเข้าสู่ระบบก่อนทำรายการสั่งซื้อ');
                await dialog.dismiss();
            });
        });
    });

    test('TCS-PRODUCT-030', async ({ page }) => {
        await page.goto('http://147.50.253.136/');
        await page.getByRole('link', { name: 'ตะกร้าสินค้า' }).click();
        await page.getByRole('checkbox').nth(1).check();
        await page.getByRole('button', { name: 'ขอใบเสนอราคา' }).click();
        await page.getByRole('textbox', { name: 'ชื่อจริง' }).click();
        await page.getByRole('textbox', { name: 'ชื่อจริง' }).fill('ปรีดี');
        await page.getByRole('textbox', { name: 'นามสกุล' }).click();
        await page.getByRole('textbox', { name: 'นามสกุล' }).fill('พนมยงต์');
        await page.getByRole('textbox', { name: '08x-xxx-xxxx' }).click();
        await page.getByRole('textbox', { name: '08x-xxx-xxxx' }).fill('0684567890');
        await page.getByRole('textbox', { name: 'example@mail.com' }).click();
        await page.getByRole('textbox', { name: 'example@mail.com' }).fill('predee@gmail.com');
        await page.getByRole('textbox', { name: 'เช่น เดินสาย LAN อาคาร A' }).click();
        await page.getByRole('textbox', { name: 'เช่น เดินสาย LAN อาคาร A' }).fill('KrongKran');
        await page.getByRole('textbox', { name: 'ที่อยู่สำหรับออกใบเสนอราคา' }).click();
        await page.getByRole('textbox', { name: 'ที่อยู่สำหรับออกใบเสนอราคา' }).fill('100/10 หมู่บ้าน อ.ไทรน้อย ต.ไทรใหญ่ จ.นนทบุรี 11150');
        
        await page.once('dialog', async dialog => {
            await expect(dialog.message()).toBe('กรุณาเข้าสู่ระบบก่อนส่งคำขอใบเสนอราคา');
            await dialog.dismiss();
        });
    });
});