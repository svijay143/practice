const {test}= require('@playwright/test')
const {login}= require ('../../pages/login')

test('tc001', async({page})=>
{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    const newobj= new login(page)

    await newobj.loginaction('Admin', 'admin123')

})