exports.Logout = class Logout{

constructor(page){
    this.page = page;
    this.logout = "#logout2";
}

async clickOnLogout(){
    await this.page.locator(this.logout).click();
}
}