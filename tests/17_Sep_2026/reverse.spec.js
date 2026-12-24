const{test, expect}= require ('@playwright/test')

test('inbuilt', async ({})=>{

    let s= 'vijay'

    let rev= s.split('').reverse().join('')

    console.log(rev)

})

test('function', async ({})=>{

    function rev(s)
    {
        return s.split('').reverse().join('')
    }

    console.log(rev('shelke'))

})

test('loop', async ({})=>{

    let name='madam'
    let revname=''

    for (let i=name.length-1; i>=0; i--)
    {
        revname= revname+ name[i]
    }

    if (name==revname)
    {
        console.log(name, 'is a palindrome')
    }
    else
    {
        console.log(name, 'is not a palindrome')
    }

    console.log(revname)
})


test('without reverse', async ({})=>{

    let name='madamm'
    let ispalindrome= true
for (let i=0; i<name.length/2; i++)
{
        if (name[i]!==name[name.length-1-i])
        {
            ispalindrome= false
            break;
        }
}

if(ispalindrome)
{
    console.log(name, 'is a palindrome')
}
else
{
    console.log(name, 'is not a palindrome')
}

})