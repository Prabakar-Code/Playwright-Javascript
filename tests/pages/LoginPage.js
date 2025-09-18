exports.LoginPage = class LoginPage{

constructor(page){
    this.page = page;
    this.loginLink = "#login2";
    this.userName = "#loginusername";
    this.passWord = "#loginpassword";
    this.loginButton ="//button[text()='Log in']";
    this.closeButton = "//button[text()='Log in']/../button[text()='Close']";
}

async launchBrowserAndEnterURL(){
    await this.page.goto("https://www.demoblaze.com/");
}

async login(username, password){
    await this.page.locator(this.loginLink).click();
    await this.page.locator(this.userName).fill(username);
    await this.page.locator(this.passWord).fill(password);
    await this.page.locator(this.loginButton).click();
}
}