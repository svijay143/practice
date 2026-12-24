const{test, expect}= require ('@playwright/test')

test('tc02', async ({})=>{

let number= 17;
let isprime= true

for (let i=3; i<number; i++)
{
    if (number%i==0)
    {
        isprime= false
        break;
    }
}

if (isprime) {
    console.log(number, 'is a prime number')
} else {
    console.log(number, 'is not a prime number')
}

})

test('1 to 100', async ({})=>{

for (let i=3; i<100; i++)
{
    let isprime= true

    for (let j=2; j<i; j++)
    {
        if (i%j==0)
        {
            isprime= false;
            break;
        }
    }

if (isprime)
{
    console.log(i)
}
}

})