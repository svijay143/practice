const{test, expect}= require ('@playwright/test')

test('tc02', async ({})=>{

    const arr = [10, 20, 10, 30, 10, 40, 20];

    const dupes=[]

for(let i=0; i<arr.length; i++)
{

    let count=0
    for (let j=0; j<arr.length; j++)
    {
        if(arr[i]==arr[j])
        {
            count++
        }
    }

    if (count>1 && !dupes.includes(arr[i]))
    {
        dupes.push(arr[i])
        console.log(arr[i], 'repeated', count, 'times')
    }
}

})