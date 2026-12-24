import { test, expect } from '@playwright/test';

test('secondlargest', async ({ page }) => {

const numbers = [45, 12, 78, 34, 89, 23, 67, 56];

let highest= -Infinity
let secondhighest= -Infinity

for (let i=0; i<numbers.length; i++)
{
    if (numbers[i]>highest)
    {
        secondhighest= highest;
        highest= numbers[i]
    }
    else if (numbers[i]>secondhighest && numbers[i]!==highest)
    {
        secondhighest= numbers[i];
    }
}
    console.log("largest number is", highest)
    console.log("second largest numbers is", secondhighest)
}); 