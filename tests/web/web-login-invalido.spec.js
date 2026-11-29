// Dia 9: Automação Web de Login e Formulários com Playwright
const { test, expect } = require('@playwright/test');

test('Deve exibir mensagem de erro ao informar senha inválida', async ({ page }) => {
    // 1. Navega até a página de teste de login
    //await page.goto('URL'): Abre o site no navegador.
        await page.goto('https://the-internet.herokuapp.com/login');
    
    // 2. Preenche usuário correto e senha errada
    //await page.fill('seletor', 'texto'): Simula digitação do robô dentro de campo de texto (input)
    await page.fill('#username', 'tomsmith');
    await page.fill('#password', 'SenhaErrada');

    // 3. Clica no botão de submit
    //Simula o clique do mouse em um botão ou link.
    await page.click('button[type="submit"]');

    // 4. Valida se a mensagem de falha está visível na tela
    //Encontra um elemento visual na página (como uma caixa de mensagem).
    //Seletor CSS, símbolo de jogo da velha (#) indica que estamos buscando o elemento pelo seu ID exclusivo na página (id="flash")
    const mensagemFalha = page.locator('#flash');
    //Valida se o elemento realmente apareceu na tela.
    await expect(mensagemFalha).toBeVisible();
    //Valida se o texto visível da tela contém o trecho esperado.
    await expect(mensagemFalha).toContainText('Your password is invalid!');
    });