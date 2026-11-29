// Dia 12: Usando massa de dados externa (Fixtures)
const { test, expect } = require('@playwright/test');
const dados = require('../../fixtures/dados-teste');

test('Deve realizar login usando dados da fixture', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');

    await page.getByLabel('Username').fill(dados.usuarioValido.username);
    await page.getByLabel('Password').fill(dados.usuarioValido.password);
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByRole('heading', { name: 'Secure Area', exact: true })).toBeVisible();
});