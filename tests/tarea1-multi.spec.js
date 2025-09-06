const {test,expect} = require('@playwright/test');

const casos = [
    {name: "Caso 1 Tarea", url: 'https://es.wikipedia.org', esperado: 'Wikipedia, la enciclopedia libre'},
    {name: "Caso 2 Tarea", url: 'https://es.wikipedia.org', esperado: /Wikipedia/},
    {name: "Caso 3 Tarea", url: 'https://www.orangehrm.com/', esperado: 'Human Resources Management Software | HRMS | OrangeHRM'},
    {name: "Caso 4 Tarea", url: 'https://www.orangehrm.com/', esperado: /Orange/}
]
for (const {name, url, esperado} of casos) {
    test(`${name}: validar el titulo correcto en ${url}`, async ({page}) => {
        //Abre la pagina example.com
        await page.goto(url);
        await sleep(1000);

        //Verificacion del titulo exacto
        await expect(page).toHaveTitle(esperado);
    })
}

function sleep (time) {
    return new Promise(resolve => setTimeout(resolve, time));
}