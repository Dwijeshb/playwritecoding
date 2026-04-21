import {test, expect} from '@playwright/test';

test('should have the correct title', async ({page}) => {
  await page.goto('https://app.vwo.com', { timeout: 60000 });
  await expect(page).toHaveTitle('Login - VWO');
}
);
