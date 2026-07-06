export class Homepage{
constructor(page){
    this.page=page;
    this.orgLink='(//a[text()="Organizations"])[1]';
    this.userIcon='//img[contains(@src,"user.PNG")]';
    this.signOut='text=Sign out';
}
async goToOrganisations(){
    await this.page.click(this.orgLink);
}
async logout(){
    await this.page.hover(this.userIcon);
    await this.page.click(this.signOut);
}
}