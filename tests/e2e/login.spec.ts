import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://clients.fxprimus.com/en/login');
  await page.getByRole('textbox', { name: 'Username / Email*' }).click();
  await page.getByRole('textbox', { name: 'Password*' }).click();
});