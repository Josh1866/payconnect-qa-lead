
import { test, expect } from '@playwright/test';

test('Successful payment', async ({ page }) => {
  await page.goto('/checkout.html');
  await page.getByTestId('payment-method-card').click();
  await page.getByTestId('submit-payment').click();
  await expect(page.getByTestId('confirmation-screen')).toBeVisible();
});
