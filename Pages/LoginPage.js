class LoginPage {

    constructor(page) {

        this.page = page;

        this.usernameInput = page.getByPlaceholder('E-Mail Address');
        this.password = page.getByPlaceholder('Password');
        this.loginButton = page.locator(`//input[@type="submit"]`)

    }

    

    async launchurl() {
        await this.page.navigate('/login')
    }

    async enterusername(username) {
        await this.usernameInput.fill(username);
    }

    async enterpassword(password) {
        await this.password.fill(password);
    }

    async clicklogin() {
        await this.loginButton.click();
    }

    async login(username, password) {
        await this.enterusername(username);
        await this.enterpassword(password);
        await this.clicklogin();
    }
}

module.exports = { LoginPage };