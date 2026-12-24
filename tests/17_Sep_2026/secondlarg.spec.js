const{test, expect}= require ('@playwright/test')

test('tc01', async ({})=>
{

const arr = [10, 5, 100, 99, 15, 12];
let largest= -Infinity
let secondlargest= -Infinity

for (let i=0; i<arr.length; i++)
{
    if (arr[i]>largest)
    {
        secondlargest= largest
        largest= arr[i]
    }

    else if (arr[i]>secondlargest && largest!=arr[i])
        {
            secondlargest= arr[i]
        }
}

console.log(largest)
console.log(secondlargest)

})
