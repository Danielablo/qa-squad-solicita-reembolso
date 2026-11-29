
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const dados = require('../../fixtures/dados-teste');

test('Deve validar erro de senha inválida usando POM', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.acessar();
    await loginPage.realizarLogin(dados.usuarioValido.username, dados.usuarioInvalido.password);

    await expect(loginPage.mensagemErroSenha).toBeVisible();
});