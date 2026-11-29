// Dia 6: Primeiro Teste Web com Navegação Real
const { test, expect } = require('@playwright/test');

test('Deve abrir a página do Playwright e verificar o título', async ({ page }) => {
    // 1. Acessa uma página web real
    await page.goto('https://playwright.dev/');

    // 2. Tira uma foto da tela (opcional) ou valida o título
    await expect(page).toHaveTitle(/Playwright/);
});