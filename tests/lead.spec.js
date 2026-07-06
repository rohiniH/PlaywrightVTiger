import {expect, test} from '@playwright/test'
import lead from '../testData/lead.json'
import login from '../testData/login.json'

test('create lead', async ({ page }) => {

    await page.goto(login.url);

    await page.locator('//input[@name="user_name"]').fill(login.userName);
    await page.locator('//input[@name="user_password"]').fill(login.password);
    await page.getByRole('button', { name: 'Login' }).click();

    await page.locator('(//a[text()="Leads"])[1]').click();

    await page.locator('//img[contains(@src,"btnL3Add")]').click();

    await page.locator('//input[@name="firstname"]').fill(lead.firstName);
    await page.locator('//input[@name="lastname"]').fill(lead.lastName);
    await page.locator('//input[@name="company"]').fill(lead.organisationValue);

    await page.locator('(//input[@title="Save [Alt+S]"])[1]').click();

    await expect(page.locator('//span[@id="dtlview_Last Name"]'))
        .toHaveText('H');

    await expect(page.locator('//span[@id="dtlview_Company"]'))
        .toHaveText('org122');

    await page.locator('//img[contains(@src,"user.PNG")]').hover();
    await page.locator('//a[text()="Sign Out"]').click();

});