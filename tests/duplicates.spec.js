import { test, expect } from '@playwright/test';

test('duplicates', async ({ page }) => {

const numbers = [10, 20, 30, 20, 40, 50, 10, 60, 30, 70, 20];

const dupes= [];

console.log(numbers.length);

for (let i=0; i<numbers.length-1;i++)

    {
        for (let j=i+1; j<numbers.length; j++)
        {
            if (numbers[i]===numbers[j])
            {
                if (!dupes.includes(numbers[i]))

                {dupes.push(numbers[i])}
            }
        }
    }

    console.log(dupes);

}); 