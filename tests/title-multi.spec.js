const {test,expect} = require('@playwright/test');

const casos = [
    {name: "Caso 1 ejemplo", url: 'https://example.com/', esperado: 'Example Domain'},
    {name: "Caso 2 ejemplo", url: 'https://example.com/', esperado: /Example/},
    {name: "Caso 3 ejemplo", url: 'https://www.google.com/', esperado: 'Google'},
    {name: "Caso 4 ejemplo", url: 'https://www.google.com/', esperado: /Google/},
    {name: "Caso 5 ejemplo", url: 'https://www.youtube.com/', esperado: 'YouTube'},
    {name: "Caso 6 ejemplo", url: 'https://www.youtube.com/', esperado: /YouTube/}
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