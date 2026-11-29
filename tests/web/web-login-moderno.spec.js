// Dia 11: Seletores Modernos e Resilientes (User-Facing Locators)
const { test, expect } = require('@playwright/test');

test('Deve realizar login com sucesso usando seletores modernos', async ({ page }) => {
    // 1. Acessa a página de login
    await page.goto('https://the-internet.herokuapp.com/login');

    // 2. Localiza os campos pelo rótulo (Label) que o usuário lê na tela
    //Procura na tela a etiqueta escrita "Username" foca automaticamente no campo de digitação ligado a ela
    await page.getByLabel('Username').fill('tomsmith');
    await page.getByLabel('Password').fill('SuperSecretPassword!');

    // 3. Localiza o botão pelo papel (Role) e pelo texto visível
    //Busca um elemento que tenha a função de botão ('button') e cujo texto seja 'Login'
    await page.getByRole('button', { name: 'Login' }).click();

    // 4. Valida o título da área logada usando getByRole('heading')
    //Na página existem dois títulos contendo "Secure Area" ("Secure Area" e "Welcome to the Secure Area..."), 
    // //o parâmetro exact: true exige correspondência exata para evitar conflito (strict mode violation)
    const tituloAreaSegura = page.getByRole('heading', { name: 'Secure Area', exact: true });
    await expect(tituloAreaSegura).toBeVisible();

    // 5. Valida a presença do botão de Logout
    //No site de treino, o botão visual de Logout é tecnicamente um link (<a>), por isso usamos 'link'
    await expect(page.getByRole('link', { name: 'Logout' })).toBeVisible();
});