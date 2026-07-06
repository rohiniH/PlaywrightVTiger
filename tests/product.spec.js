import {expect, test} from '@playwright/test'
import product from '../testData/product.json'
import login from '../testData/login.json'

test('create product', async ({ page }) => {
   await page.goto(login.url);

    await page.locator('//input[@name="user_name"]').fill(login.userName);
    await page.locator('//input[@name="user_password"]').fill(login.password);
  await page.getByRole('button', { name: 'Login' }).click();

  await page.locator('(//a[text()="Products"])[1]').click();
  await page.locator('//img[contains(@src,"btnL3Add")]').click();

  await page.locator('//input[@name="productname"]').fill(product.productName);
  await page.locator('(//input[contains(@value,"Save")])[1]').click();

  await expect(page.locator('//span[@id="dtlview_Product Name"]')).toHaveText(product.productName);

  await page.locator('//img[contains(@src,"user.PNG")]').hover();
  await page.locator('//a[text()="Sign Out"]').click();
});