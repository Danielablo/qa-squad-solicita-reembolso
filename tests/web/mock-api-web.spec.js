// Dia 14: Interceptação de Rede (page.route) e Mock de API
const { test, expect } = require('@playwright/test');

test('Deve interceptar a API e exibir dado mockado na tela', async ({ page }) => {
    // 1. Configura o interceptador (Mock) ANTES de abrir a página
    //Escuta qualquer requisição de rede que termine com /api/v1/fruits. 
    // Os dois asteriscos (**) significam "qualquer domínio antes desse caminho"
    await page.route('**/api/v1/fruits', async (route) => {
        const respostaSimulada = [
            { name: 'Reembolso Aprovado Squad', id: 999 }
        ];

        // 2. Responde diretamente para o navegador sem ir no servidor real
        //Bloqueia o envio para o servidor real e cumpre a requisição devolvendo os dados 
        // que definimos (status, contentType e body)
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            // Converte o objeto/array JavaScript em texto JSON puro para trafegar na rede HTTP.
            body: JSON.stringify(respostaSimulada)
        });
    });

    // 3. Acessa a página que dispara a chamada para /api/v1/fruits
    await page.goto('https://demo.playwright.dev/api-mocking');

    // 4. Valida que o texto injetado pelo nosso Mock apareceu na interface
    await expect(page.getByText('Reembolso Aprovado Squad')).toBeVisible();
});