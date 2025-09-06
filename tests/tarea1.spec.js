const {test, expect} = require('@playwright/test');

test('valida el titulo exacto TAREA', async ({page}) => {
    //Abre la pagina example.com
    await page.goto('https://es.wikipedia.org/');
    await sleep(5000);

    //Verificacion del titulo exacto
    await expect(page).toHaveTitle('Wikipedia, la enciclopedia libre');
})

test('valida el titulo parcial TAREA', async ({page}) => {
    //Abre la pagina example.com
    await page.goto('https://es.wikipedia.org/');
    await sleep(5000);

    //Verificacion del titulo exacto
    await expect(page).toHaveTitle(/Wikipedia/);
})

test('valida el titulo exacto orange hrm TAREA', async ({page}) => {
    //Abre la pagina example.com
    await page.goto('https://www.orangehrm.com/');
    await sleep(5000);

    //Verificacion del titulo exacto
    await expect(page).toHaveTitle('Human Resources Management Software | HRMS | OrangeHRM');
})

test('valida el titulo parcial orange hrm TAREA', async ({page}) => {
    //Abre la pagina example.com
    await page.goto('https://www.orangehrm.com/');
    await sleep(5000);

    //Verificacion del titulo exacto
    await expect(page).toHaveTitle(/Orange/);
})

function sleep (time) {
    return new Promise(resolve => setTimeout(resolve, time));
}