// Dia 11: Exercício do Zero — Login Inválido com Seletores Modernos
const { test, expect } = require('@playwright/test');
test('Deve validar erro de login usando seletores modernos', async ({ page }) => {
    // 1. Acessa a página de login
    await page.goto('https://the-internet.herokuapp.com/login');

    // 2. Localiza os campos pelo rótulo (Label) que o usuário lê na tela
    //Procura na tela a etiqueta escrita "Username" foca automaticamente no campo de digitação ligado a ela
    await page.getByLabel('Username').fill('tomsmith');
    await page.getByLabel('Password').fill('SenhaInvalida!');

    // 3. Localiza o botão pelo papel (Role) e pelo texto visível
    //Busca um elemento que tenha a função de botão ('button') e cujo texto seja 'Login'
    await page.getByRole('button', { name: 'Login' }).click();


    // 5. Valida a presença do botão de Login
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    await expect(page.getByText('Your password is invalid!')).toBeVisible();


});