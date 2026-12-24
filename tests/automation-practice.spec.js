import { test, expect } from '@playwright/test';
import fs from 'node:fs';

const practiceUrl = 'https://testautomationpractice.blogspot.com/';
const screenshotsDir = 'Screenshots';

fs.mkdirSync(screenshotsDir, { recursive: true });

function screenshotName(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

test.beforeEach(async ({ page }) => {
  await page.goto(practiceUrl);
});

test.afterEach(async ({ page }, testInfo) => {
  const screenshotPath = `${screenshotsDir}/${screenshotName(testInfo.title)}.png`;
  await page.screenshot({ path: screenshotPath, fullPage: true });
  await testInfo.attach('Test screenshot', {
    path: screenshotPath,
    contentType: 'image/png',
  });
});

test('completes and verifies the data entry form', async ({ page }) => {
  await page.locator('#name').fill('Automation Test');
  await page.locator('#email').fill('tester@example.com');
  await page.locator('#phone').fill('9876543210');
  await page.locator('#male').check();
  await page.locator('#monday').check();
  await page.locator('#friday').check();
  await page.locator('#country').selectOption('india');
  await page.locator('#colors').selectOption(['blue', 'green']);
  await page.locator('#animals').selectOption(['dog', 'elephant']);
  await page.locator('#start-date').fill('2026-12-22');
  await page.locator('#end-date').fill('2026-12-31');

  await expect(page.locator('#name')).toHaveValue('Automation Test');
  await expect(page.locator('#email')).toHaveValue('tester@example.com');
  await expect(page.locator('#phone')).toHaveValue('9876543210');
  await expect(page.locator('#male')).toBeChecked();
  await expect(page.locator('#monday')).toBeChecked();
  await expect(page.locator('#friday')).toBeChecked();
  await expect(page.locator('#country')).toHaveValue('india');
  await expect(page.locator('#colors')).toHaveValues(['blue', 'green']);
  await expect(page.locator('#animals')).toHaveValues(['dog', 'elephant']);
  await expect(page.locator('#start-date')).toHaveValue('2026-12-22');
  await expect(page.locator('#end-date')).toHaveValue('2026-12-31');
});

test('handles simple, confirm, and prompt alerts', async ({ page }) => {
  page.once('dialog', async (dialog) => {
    expect(dialog.type()).toBe('alert');
    expect(dialog.message()).toBe('I am an alert box!');
    await dialog.accept();
  });
  await page.locator('#alertBtn').click();

  page.once('dialog', async (dialog) => {
    expect(dialog.type()).toBe('confirm');
    expect(dialog.message()).toBe('Press a button!');
    await dialog.accept();
  });
  await page.locator('#confirmBtn').click();
  await expect(page.locator('#demo')).toHaveText('You pressed OK!');

  page.once('dialog', async (dialog) => {
    expect(dialog.type()).toBe('prompt');
    expect(dialog.message()).toBe('Please enter your name:');
    await dialog.accept('Playwright');
  });
  await page.locator('#promptBtn').click();
  await expect(page.locator('#demo')).toContainText('Playwright');
});

test('uploads one and multiple files', async ({ page }) => {
  await page.locator('#singleFileInput').setInputFiles({
    name: 'single.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('single file upload'),
  });
  await page.getByRole('button', { name: 'Upload Single File' }).click();
  await expect(page.getByText('Single file selected')).toContainText('single.txt');

  await page.locator('#multipleFilesInput').setInputFiles([
    {
      name: 'first.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('first file'),
    },
    {
      name: 'second.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('second file'),
    },
  ]);
  await page.getByRole('button', { name: 'Upload Multiple Files' }).click();
  await expect(page.getByText('Multiple files selected')).toContainText('first.txt');
  await expect(page.getByText('Multiple files selected')).toContainText('second.txt');
});

test('checks static, dynamic, and pagination table data', async ({ page }) => {
  const staticRows = page.getByRole('table').filter({ hasText: 'Learn Selenium' });
  await expect(staticRows).toContainText('Amit');
  await expect(staticRows).toContainText('300');

  const chromeRow = page.locator('#taskTable tbody tr').filter({ hasText: 'Chrome' });
  await expect(chromeRow).toBeVisible();
  await expect(page.getByText(/CPU load of Chrome process:/)).toContainText(/%/);
  await expect(chromeRow).toContainText(/%/);

  const laptopRow = page.locator('#productTable tbody tr').filter({ hasText: 'Laptop' });
  await laptopRow.locator('input[type="checkbox"]').check();
  await expect(laptopRow.locator('input[type="checkbox"]')).toBeChecked();

  await page.locator('#pagination li a', { hasText: '2' }).click();
  await expect(page.locator('#productTable tbody tr').first()).toContainText(/.+/);
});

test('double-click copies text and opens a new tab', async ({ page }) => {
  await page.getByRole('button', { name: 'Copy Text' }).dblclick();
  await expect(page.locator('#field2')).toHaveValue('Hello World!');

  const popupPromise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'New Tab' }).click();
  const popup = await popupPromise;
  await popup.waitForLoadState('domcontentloaded');
  await expect(popup).toHaveURL(/pavantestingtools\.com/);
  await popup.close();
});
