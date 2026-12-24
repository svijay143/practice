import { test, expect } from '@playwright/test';

test('url', async ({ page }) => {

    function add(str)
    {
        return str.split('').reverse().join('');
    }

    console.log(add('vaishali'));

}); 