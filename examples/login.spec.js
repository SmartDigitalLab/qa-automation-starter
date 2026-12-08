const { test, expect } = require('@playwright/test');
test('local login form requires email', async ({ page }) => {
  await page.setContent('<form><label>Email <input type="email" required></label><button>Sign in</button></form>');
  await page.getByRole('button', { name: 'Sign in' }).click();
  expect(await page.getByLabel('Email').evaluate(el => el.validity.valueMissing)).toBe(true);
});
