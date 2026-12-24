const {test, expect}= require('@playwright/test')

test('TC01', async({page})=>
{
    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.waitForTimeout(1000)

    page.once('dialog', async dialog=>{

    await page.waitForTimeout(1000)

    console.log(dialog.type())

    console.log(dialog.message())

    await dialog.accept();

    })

    await page.locator('#alertBtn').click();

    await page.waitForTimeout(1000)

    page.once('dialog', async dialog=>{
    
    await page.waitForTimeout(1000)

    console.log(dialog.type())

    console.log(dialog.message())

    await dialog.dismiss();

    })

    await page.locator('#confirmBtn').click()

    page.once('dialog', async dialog=>{
    
    await page.waitForTimeout(1000)

    console.log(dialog.type())

    console.log(dialog.message())

    expect(dialog.message()).toBe('Please enter your name:')

    await dialog.accept();

    })

    await page.locator('#promptBtn').click()

})