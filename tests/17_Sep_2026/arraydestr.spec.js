const{test, expect}= require ('@playwright/test')

test('tc02', async ({})=>{

    const arr = ['Viju', 30, 'QA Engineer', 'Playwright', 'JavaScript'];

    const [name, Agent, role, tool, langu]= arr

    console.log(name);
    console.log(langu)
    console.log(role)
})