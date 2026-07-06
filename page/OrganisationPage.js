export class OrganizationPage {
    constructor(page){
        this.page=page;
        this.createBtn='//img[contains(@src,"btnL3Add")]';
        this.orgNameInput='//input[@name="accountname"]';
        this.saveBtn='(//input[contains(@value,"Save")])[1]';
        this.headerText='//span[@id="dtlview_Organization Name"]';
    }
    async createOrganisation(orgName){
        await this.page.click(this.createBtn);
        await this.page.fill(this.orgNameInput,orgName);
        await this.page.click(this.saveBtn);
    }
    async validateOrganisation(orgName){
        await this.page.waitForTimeout(2000);
        return this.page.locator(this.headerText);
    }
}