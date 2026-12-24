import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    await page.waitForTimeout(1000);

    const table= await page.locator('#productTable');

    const columns = page.locator('#productTable thead tr th')

    const rows = page.locator('#productTable tbody tr')

    const totalcolumns = await columns.count();

    const totalrows = await rows.count();

    // console.log('total number of columns are', totalcolumns)
    // console.log('total number of rows are', totalrows)

    // expect(totalcolumns).toBe(4);
    // expect(totalrows).toBe(5);

    //****selecting particular element from table using filter****//

    // const targetrow= rows.filter({hasText: 'Smartwatch'})

    // const dabba= targetrow.locator('input[type="checkbox"]');

    // await dabba.check();

    // expect(await dabba.isChecked()).toBeTruthy();

    //****selecting particular element from table using for loop****//

    // for(let i=0; i<totalrows; i++)
    // {
    //     const product=await rows.nth(i).textContent();

    //     if(product.includes('Wireless Earbuds'))
    //     {
    //        const dabba= await rows.nth(i).locator('input[type="checkbox"]')
    //        await dabba.check();
    //        expect(await dabba.isChecked()).toBeTruthy();
    //     }
    // }

    //****selecting multiple elements from table using filter****//

    //const products=['Wireless Earbuds', 'Laptop', 'Tablet']

    // for(const product of products)
    // {
    //     const targetproduct= rows.filter({hasText: product});
    //     await targetproduct.locator('input[type="checkbox"]').check();
    // }


    for (let i = 0; i < await rows.count(); i++) {

    const product = await rows.nth(i).textContent();

        for (let j = 0; j < products.length; j++) {

        if (product.includes(products[j])) {

            await rows.nth(i).locator('input[type="checkbox"]').check();

        }
    }
}

// Printing all elements from the table without header

// for (let i=0; i<totalrows; i++)

// {
//     const cells= rows.nth(i).locator('td');
//     const cellcount= cells.count();

//     const arr=[];
//     for(let j=0; j<await cellcount-1; j++)
//     {
//         arr.push(await cells.nth(j).textContent());
//     }

//     console.log(arr);
// }
//     await page.waitForTimeout(1000);



// Pritining all data with headers
// const header=await page.locator('#productTable thead tr th').allTextContents();
// console.log(header);

// for(let i=0; i<totalrows; i++)
// {
//     const rowdata= await rows.nth(i).locator('td').allTextContents();
//     console.log(rowdata);
// }


// printing data from all pages

const pages= await page.locator('#pagination li');
const totalpages= await pages.count();
console.log(totalpages)

for (let i=0; i<totalpages; i++)
{
if(i>0)
{
    await page.locator('#pagination li').nth(i).click();
}

await page.waitForTimeout(1000);

    for(let j=0; j<totalrows; j++)
    {
        const cells= await rows.nth(j).locator('td');
        const cellcount= await cells.count();
        const arr=[];

        for (let k=0; k<cellcount; k++)
        {
            arr.push(await cells.nth(k).textContent());
        }
        console.log(arr);
    }
}
});