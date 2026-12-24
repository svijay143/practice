const {expect}= require('@playwright/test')

class login{

    constructor(page)
    {
        this.page=page;

        this.username= this.page.getByPlaceholder('Username')
        this.password= this.page.getByPlaceholder('Password')
        this.loginbtn= this.page.getByRole('button', {name: 'Login'});
    }

    async loginaction(a, b)
    {
        await this.username.fill(a)
        await this.password.fill(b)
        await this.loginbtn.click();
    }
}

module.exports={login}