import {expect, test} from '@playwright/test'
import organisation from "../testData/organisation.json"
import { getOrgName } from '../Utility/utils';
import LoginPage from '../page/LoginPage';
import  OrganizationPage  from '../page/OrganisationPage';
import homePage from '../page/HomePage'
test('create organisation',async({page})=>{
    // await page.goto('http://localhost:8888/');
    // await page.locator('//input[@name="user_name"]').fill('admin');
    // await page.locator('//input[@name="user_password"]').fill('admin');
    // await page.getByRole('button',{name:'Login'}).click();
    // await page.locator('(//a[text()="Organizations"])[1]').click();
    // await page.locator('//img[contains(@src,"btnL3Add")]').click();
    // await expect(page.locator('//span[text()="Creating New Organization"]')).toBeVisible();
    // await page.locator('//input[@name="accountname"]').fill('Organisation123455');
    // await page.locator('(//input[contains(@value,"Save")])[1]').click();
    // await expect(page.locator('//span[@id="dtlview_Organization Name"]')).toHaveText('Organisation123455');
    // await page.locator('//img[contains(@src,"user.PNG")]').hover();    
    //await page.locator('//a[text()="Sign Out"]').click();   


////Reading data from json


//     await page.goto(organisation.url);
//     await page.locator('//input[@name="user_name"]').fill(organisation.userName);
//     await page.locator('//input[@name="user_password"]').fill(organisation.password);
//     await page.getByRole('button',{name:'Login'}).click();
//     await page.locator('(//a[text()="Organizations"])[1]').click();
//     await page.locator('//img[contains(@src,"btnL3Add")]').click();
//     await expect(page.locator('//span[text()="Creating New Organization"]')).toBeVisible();
//    // await page.locator('//input[@name="accountname"]').fill(organisation.organisationValue);
//     const orgName=getOrgName(organisation.organisationValue);
//     await page.locator('//input[@name="accountname"]').fill(orgName);
//    await page.locator('(//input[contains(@value,"Save")])[1]').click();
// //    await page.locator(page.waitForSelector('//span[@id="dtlview_Organization Name"]', { state: 'visible', timeout: 5000 });
// await page.locator('//span[@id="dtlview_Organization Name"]').waitFor();   
// await expect(page.locator('//span[@id="dtlview_Organization Name"]')).toHaveText(orgName);
//     await page.locator('//img[contains(@src,"user.PNG")]').hover();
//     await page.locator('//a[text()="Sign Out"]').click();  
//added comments
const orgName=getOrgName(organisation.organisationValue);
const loginPage=new LoginPage(page);
const homePage=new HomePage(page);
const orgPage=new OrganizationPage(page);

 await page.goto(organisation.url);
//login
await loginPage.login(organisation.userName,organisation.password)

await homepage.gotToOrganisations();

await orgPage.createOrganisation(orgName);
const header = await orgPage.validateOrganisation(orgName);
await expect(header).toHaveText(orgName);
await homepage.logout();    

})