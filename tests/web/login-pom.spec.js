// Dia 13: Teste Web limpo utilizando Page Object Model (POM)
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const dados = require('../../fixtures/dados-teste');

test('Deve realizar login com sucesso usando Page Object Model', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.acessar();
    await loginPage.realizarLogin(dados.usuarioValido.username, dados.usuarioValido.password);

    await expect(loginPage.tituloAreaSegura).toBeVisible();
});