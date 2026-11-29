// Dia 12: Agrupamento com test.describe e preparação com test.beforeEach
const { test, expect } = require('@playwright/test');

//Cria uma suíte lógica dentro do arquivo.
test.describe('Autenticação — Fluxos de Login', () => {

    // Executa automaticamente ANTES de cada teste abaixo
    test.beforeEach(async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/login');
    });

    test('Cenário 01: Deve realizar login com credenciais válidas', async ({ page }) => {
        await page.getByLabel('Username').fill('tomsmith');
        await page.getByLabel('Password').fill('SuperSecretPassword!');
        await page.getByRole('button', { name: 'Login' }).click();

        await expect(page.getByRole('heading', { name: 'Secure Area', exact: true })).toBeVisible();
    });

    test('Cenário 02: Deve bloquear acesso com senha inválida', async ({ page }) => {
        await page.getByLabel('Username').fill('tomsmith');
        await page.getByLabel('Password').fill('SenhaErrada');
        await page.getByRole('button', { name: 'Login' }).click();

        await expect(page.getByText('Your password is invalid!')).toBeVisible();
    });

});