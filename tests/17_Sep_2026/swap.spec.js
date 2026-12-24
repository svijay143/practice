const{test, expect}= require ('@playwright/test')

test('swap', async ({})=>{

    let a=10
    let b=20

    [a, b]= [b,a]
    console.log(a)
    console.log(b)

})

test('swap1', async ({})=>{

    let a=10
    let b=20

    let c=a
    a=b
    b=c
    
    console.log(a)
    console.log(b)

})

