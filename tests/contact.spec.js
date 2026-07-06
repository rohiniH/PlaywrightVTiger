import {expect, test} from '@playwright/test'
import contact from '../testData/contact.json'
import login from '../testData/login.json'
test('create contact',async({page})=>{
  
    // await page.goto('http://localhost:8888/');
    // await page.locator('//input[@name="user_name"]').fill('admin');
    // await page.locator('//input[@name="user_password"]').fill('admin');
    // await page.getByRole('button',{name:'Login'}).click();
    // await page.locator('(//a[text()="Contacts"])[1]').click();
    // await page.locator('//img[contains(@src,"btnL3Add")]').click();
    // await page.locator('//input[@name="firstname"]').fill(Rohini1');
    // await page.locator('//input[@name="lastname"]').fill('H1');
    // await page.locator('(//input[contains(@value,"Save")])[1]').click();
    // await expect(page.locator('//span[@id="dtlview_First Name"]')).toHaveText('Rohini1');
    // await expect(page.locator('//span[@id="dtlview_Last Name"]')).toHaveText('H1');
    // await page.locator('//img[contains(@src,"user.PNG")]').hover();
    // await page.locator('//a[text()="Sign Out"]').click();   

     await page.goto(login.url);

    await page.locator('//input[@name="user_name"]').fill(login.userName);
    await page.locator('//input[@name="user_password"]').fill(login.password);
    await page.getByRole('button',{name:'Login'}).click();
    await page.locator('(//a[text()="Contacts"])[1]').click();
    await page.locator('//img[contains(@src,"btnL3Add")]').click();
    await page.locator('//input[@name="firstname"]').fill(contact.firstName);
    await page.locator('//input[@name="lastname"]').fill(contact.lastName);
    await page.locator('(//input[contains(@value,"Save")])[1]').click();
    await expect(page.locator('//span[@id="dtlview_First Name"]')).toHaveText(contact.firstName);
    await expect(page.locator('//span[@id="dtlview_Last Name"]')).toHaveText(contact.lastName);
    await page.locator('//img[contains(@src,"user.PNG")]').hover();
    await page.locator('//a[text()="Sign Out"]').click();   

})