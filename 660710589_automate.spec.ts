import { test, expect } from "@playwright/test";

test.describe("ระบบ Register (positive)", () => {
    const userURL = "http://147.50.253.136/";

    test("TC-REG-01: สมัครสมาชิกสำเร็จด้วยข้อมูลที่ถูกต้อง", async ({ page }) => {
    const email = `test${Date.now()}@email.com`;

    await page.goto(userURL);
    await page.getByRole('link', { name: 'เข้าสู่ระบบ' }).click();

    // ✅ รอให้ modal/หน้า login โหลดเสร็จก่อน
    await page.waitForLoadState('networkidle');

    const registerBtn = page.getByRole('button', { name: 'สมัครสมาชิก' });
    await registerBtn.waitFor({ state: 'visible' }); // รอให้ปุ่มพร้อม
    await registerBtn.click();

    await page.getByRole('textbox', { name: 'ชื่อ' }).fill('name');
    await page.getByRole('textbox', { name: 'นามสกุล' }).fill('surname');
    await page.getByRole('textbox', { name: 'เบอร์โทร' }).fill('0123456789');
    await page.getByRole('textbox', { name: 'อีเมล' }).fill(email);
    await page.getByRole('textbox', { name: 'รหัสผ่าน', exact: true }).fill('0123456');
    await page.getByRole('textbox', { name: 'ยืนยันรหัสผ่าน' }).fill('0123456');
    await page.getByRole('button', { name: 'สมัครสมาชิก' }).click();

    await expect(page.getByRole('button', { name: 'เข้าสู่ระบบ' })).toBeVisible({ timeout: 30000 });
});
});

test.describe("ระบบ Register (negative)", () => {
    const userURL = "http://147.50.253.136/";
    test("TC-REG-02: สมัครสมาชิกด้วยรหัสผ่านน้อยกว่า 6 ตัวไม่สำเร็จ", async ({ page }) => {
        const email = `shortpass${Date.now()}@email.com`;
        await page.goto(userURL);
        await page.getByRole('link', { name: 'เข้าสู่ระบบ' }).click();
        await page.getByRole('button', { name: 'สมัครสมาชิก' }).click();
        await page.getByRole('textbox', { name: 'ชื่อ' }).fill('Short');
        await page.getByRole('textbox', { name: 'นามสกุล' }).fill('Password');
        await page.getByRole('textbox', { name: 'เบอร์โทร' }).fill('0123456789');
        await page.getByRole('textbox', { name: 'อีเมล' }).fill(email);
        await page.getByRole('textbox', { name: 'รหัสผ่าน', exact: true }).fill('12345');
        await page.getByRole('textbox', { name: 'ยืนยันรหัสผ่าน' }).fill('12345');
        await page.getByRole('button', { name: 'สมัครสมาชิก' }).click();
        const errorMessage = page.getByText('รหัสผ่านต้องมีอย่างน้อย 6 ตัว');
        await expect(errorMessage).toBeVisible();
        await expect(page.getByRole('button', { name: 'สมัครสมาชิก' })).toBeVisible({ timeout: 30000 });
    });

    const duplicateEmail = "registered@email.com";
    test.beforeEach(async ({ page }) => {
        await page.goto(userURL);
        await page.getByRole('link', { name: 'เข้าสู่ระบบ' }).click();
        await page.getByRole('button', { name: 'สมัครสมาชิก' }).click();
        await page.getByRole('textbox', { name: 'ชื่อ' }).fill('คนเดิม');
        await page.getByRole('textbox', { name: 'นามสกุล' }).fill('มีในระบบ');
        await page.getByRole('textbox', { name: 'เบอร์โทร' }).fill('0888888888');
        await page.getByRole('textbox', { name: 'อีเมล' }).fill(duplicateEmail);
        await page.getByRole('textbox', { name: 'รหัสผ่าน', exact: true }).fill('123456');
        await page.getByRole('textbox', { name: 'ยืนยันรหัสผ่าน' }).fill('123456');
        await page.getByRole('button', { name: 'สมัครสมาชิก' }).click();
        // ปล่อยให้มันสมัครทิ้งไว้ ถ้าสำเร็จหรือซ้ำก็ไม่เป็นไร ขอให้มีข้อมูลในระบบพอ
    });

    test("TC-REG-07: สมัครสมาชิกด้วยอีเมลซ้ำไม่สำเร็จ", async ({ page }) => {
        await page.goto(userURL);
        await page.getByRole('link', { name: 'เข้าสู่ระบบ' }).click();
        await page.getByRole('button', { name: 'สมัครสมาชิก' }).click();
        await page.getByRole('textbox', { name: 'ชื่อ' }).fill('คนใหม่');
        await page.getByRole('textbox', { name: 'นามสกุล' }).fill('แต่เมลซ้ำ');
        await page.getByRole('textbox', { name: 'เบอร์โทร' }).fill('0999999999');
        await page.getByRole('textbox', { name: 'อีเมล' }).fill(duplicateEmail);
        await page.getByRole('textbox', { name: 'รหัสผ่าน', exact: true }).fill('6543210');
        await page.getByRole('textbox', { name: 'ยืนยันรหัสผ่าน' }).fill('6543210');
        await page.getByRole('button', { name: 'สมัครสมาชิก' }).click();

        // ตรวจสอบข้อความเตือน Error (ระวัง: ต้องสะกดให้ตรงกับที่เว็บแสดงเป๊ะๆ)
        const errorAlert = page.getByText('อีเมลนี้ถูกใช้งานแล้ว');
        await expect(errorAlert).toBeVisible();

        // เช็คว่ายังอยู่ที่หน้าเดิม ไม่ได้เปลี่ยนหน้าไปไหน
        await expect(page.getByRole('button', { name: 'สมัครสมาชิก' })).toBeVisible({ timeout: 30000 });
    });
    test("TC-REG-08: สมัครสมาชิกด้วยรหัสผ่านและการยืนยันรหัสผ่านที่ไม่ตรงกันไม่สำเร็จ", async ({ page }) => {
        await page.goto(userURL);
        await page.getByRole('link', { name: 'เข้าสู่ระบบ' }).click();
        await page.getByRole('button', { name: 'สมัครสมาชิก' }).click();
        await page.getByRole('textbox', { name: 'ชื่อ' }).fill('name');
        await page.getByRole('textbox', { name: 'นามสกุล' }).fill('surname');
        await page.getByRole('textbox', { name: 'เบอร์โทร' }).fill('0123456789');
        await page.getByRole('textbox', { name: 'อีเมล' }).fill(`test${Date.now()}@test.com`);
        await page.getByRole('textbox', { name: 'รหัสผ่าน', exact: true }).fill('123456');
        await page.getByRole('textbox', { name: 'ยืนยันรหัสผ่าน' }).fill('654321'); // จงใจให้ไม่ตรงกัน
        await page.getByRole('button', { name: 'สมัครสมาชิก' }).click();
        // ตรวจสอบข้อความ Error (เปลี่ยนตามที่ระบบแสดงจริง)
        await expect(page.getByText('รหัสผ่านไม่ตรงกัน')).toBeVisible();
        await expect(page.getByRole('button', { name: 'สมัครสมาชิก' })).toBeVisible({ timeout: 30000 });
    });
});
test.describe("ระบบแอดมิน ", () => {
    const adminURL = "http://147.50.253.136/#/admin/login";
    test("TC-LGN_ADM-23: เข้าสู่ระบบในส่วนของ Admin ด้วยข้อมูลที่ถูกต้อง", async ({ page }) => {
        await page.goto(adminURL);
        await page.getByRole('textbox', { name: 'ชื่อผู้ใช้แอดมิน' }).fill('admin');
        await page.getByRole('textbox', { name: 'รหัสผ่าน' }).fill('adminmectel');
        await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();

        // ตรวจสอบว่าเข้าสู่หน้า Dashboard ของ Admin สำเร็จ
        await expect(page).toHaveURL(/.*dashboard/);
        await expect(page.getByRole('heading', { name: 'จัดการข้อมูลสินค้า' })).toBeVisible();
    });
    test("TC-LGN_ADM-24: เข้าสู่ระบบในส่วนของ Admin ด้วยข้อมูลที่ไม่ถูกต้อง", async ({ page }) => {
    await page.goto(adminURL);
    await page.getByRole('textbox', { name: 'ชื่อผู้ใช้แอดมิน' }).fill('test');
    await page.getByRole('textbox', { name: 'รหัสผ่าน' }).fill('123456');

    let dialogMessage = '';
    page.once('dialog', async dialog => {
        dialogMessage = dialog.message();
        await dialog.accept();
    });

    await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();
    await page.waitForTimeout(2000); // รอให้ dialog เด้งและถูก handle

    expect(dialogMessage).toContain('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
    await expect(page.getByRole('button', { name: 'เข้าสู่ระบบ' })).toBeVisible({ timeout: 30000 });
});

    test("TC-LGT_ADM-25: ออกจากระบบAdminสำเร็จหลังจากเข้าสู่ระบบ", async ({ page }) => {
        // 1. Login ก่อน
        await page.goto(adminURL);
        await page.getByRole('textbox', { name: 'ชื่อผู้ใช้แอดมิน' }).fill('admin');
        await page.getByRole('textbox', { name: 'รหัสผ่าน' }).fill('adminmectel');
        await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();

        // 2. กดปุ่ม Logout
        await page.getByRole('button', { name: 'ออกจากระบบ' }).click();

        // 3. ตรวจสอบว่ากลับมาหน้า Login
        await expect(page.getByRole('button', { name: 'เข้าสู่ระบบ' })).toBeVisible({ timeout: 30000 });
    });
});
test.describe("ระบบฝ่ายบัญชี ", () => {
    const accURL = "http://147.50.253.136/#/account/login";
    test("TC-LGN_ACC-26: เข้าสู่ระบบในส่วนของฝ่ายบัญชีสำเร็จ", async ({ page }) => {
        await page.goto(accURL);
        await page.getByRole('textbox', { name: 'ชื่อผู้ใช้ฝ่ายบัญชี' }).fill('account');
        await page.getByRole('textbox', { name: 'รหัสผ่าน' }).fill('mectelaccount');
        await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();

        // ตรวจสอบหน้าของบัญชี
        await expect(page.getByRole('heading', { name: 'ตรวจสอบการชำระเงิน' })).toBeVisible();
    });
    test("TC-LGN_ACC-27: เข้าสู่ระบบในส่วนของฝ่ายบัญชีไม่สำเร็จ", async ({ page }) => {
    await page.goto(accURL);
    await page.getByRole('textbox', { name: 'ชื่อผู้ใช้ฝ่ายบัญชี' }).fill('test');
    await page.getByRole('textbox', { name: 'รหัสผ่าน' }).fill('123456');

    let dialogMessage = '';
    page.once('dialog', async dialog => {
        dialogMessage = dialog.message();
        await dialog.accept();
    });

    await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();
    await page.waitForTimeout(2000);

    expect(dialogMessage).toContain('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
    await expect(page.getByRole('button', { name: 'เข้าสู่ระบบ' })).toBeVisible({ timeout: 30000 });
});
    test("TC-LGT_ACC-28: ออกจากระบบฝ่ายบัญชีสำเร็จหลังจากเข้าสู่ระบบ", async ({ page }) => {
        await page.goto(accURL);
        await page.getByRole('textbox', { name: 'ชื่อผู้ใช้ฝ่ายบัญชี' }).fill('account');
        await page.getByRole('textbox', { name: 'รหัสผ่าน' }).fill('mectelaccount');
        await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();

        // 2. Logout
        await page.getByRole('button', { name: 'ออกจากระบบ' }).click();
        // 3. เช็คว่ากลับมาหน้า Login
        await expect(page.getByRole('button', { name: 'เข้าสู่ระบบ' })).toBeVisible({ timeout: 30000 });
    });
});