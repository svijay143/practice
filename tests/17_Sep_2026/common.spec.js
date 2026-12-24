const{test, expect}= require ('@playwright/test')

test('tc02', async ({})=>{

const arr1 = [5, 10, 15, 20, 25];
const arr2 = [25, 5, 30, 15, 40];
const common= []

for (let i=0; i<arr1.length; i++)
{
    for (let j=0; j<arr2.length; j++)
    {
        if (arr1[i]==arr2[j])
        {
            common.push(arr1[i])
        }
    }
}

console.log(common)
})