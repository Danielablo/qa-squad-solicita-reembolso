const { test, expect } = require('@playwright/test');

test('Deve simular erro 500 na API de frutas via page.route', async ({ page }) => {
    // 1. Configura o interceptador ANTES de abrir a página
    await page.route('**/api/v1/fruits', async (route) => {
        await route.fulfill({
            status: 500,
            body: 'Internal Server Error'
        });
    }); //  Fecha o page.route aqui!

    // 2. Navega até a página (que vai tentar chamar a API e receberá o 500)
    await page.goto('https://demo.playwright.dev/api-mocking');

    // 3. Valida que a fruta real não carregou na tela devido ao erro 500
    await expect(page.getByText('Strawberry')).not.toBeVisible();
});