import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

   let name= 'vaishali'

   let reversed1= name.split('').reverse().join('');

   console.log(reversed1)

   let reversed2='';
   for (let i=name.length-1; i>=0; i--)
   {
    reversed2= reversed2+ name[i]
   }

   console.log(reversed2)

   function abc(str)
   {

    let reversed3='';

    for (const A of str)
    {
        reversed3= A+ reversed3;
    }

    return reversed3;

   }
   console.log(abc('vaishali'))


});