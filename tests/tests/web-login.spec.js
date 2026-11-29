// Dia 9: Automação Web de Login e Formulários com Playwright
const { test, expect } = require('@playwright/test');

test('Deve realizar login com sucesso na aplicação web', async ({ page }) => {
    // 1. Navega até a página de teste de login
    //await page.goto('URL'): Abre o site no navegador.
    await page.goto('https://the-internet.herokuapp.com/login');

    // 2. Preenche os campos de input usando o localizador por ID (#)
    //await page.fill('seletor', 'texto'): Simula digitação do robô dentro de campo de texto (input)
    await page.fill('#username', 'tomsmith');
    await page.fill('#password', 'SuperSecretPassword!');

    // 3. Clica no botão de submit
    //Simula o clique do mouse em um botão ou link.
    await page.click('button[type="submit"]');

    // 4. Valida se a mensagem de sucesso está visível na tela
    //Encontra um elemento visual na página (como uma caixa de mensagem).
    const mensagemSucesso = page.locator('#flash');
    //Valida se o elemento realmente apareceu na tela.
    await expect(mensagemSucesso).toBeVisible();
    //Valida se o texto visível da tela contém o trecho esperado.
    await expect(mensagemSucesso).toContainText('You logged into a secure area!');
});