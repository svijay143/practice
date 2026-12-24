import { test, expect } from '@playwright/test';

test('alert', async ({ page }) => {

await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

page.on('dialog', async dialog=>{

    console.log(dialog.type());
    console.log(dialog.message());
    await page.waitForTimeout(1000)
    await expect.soft(dialog.type()).toBe('alert');
    await expect.soft(dialog.message()).toBe('I am an alert box');
    await dialog.dismiss();
    // await dialog.accept();
})

await page.locator('#alertBtn').click();

})