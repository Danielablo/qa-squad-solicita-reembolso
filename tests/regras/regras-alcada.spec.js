//não cria dados; ele importa a massa de dados e faz as validações (expect).

//Traz as duas ferramentas principais do Playwright (test para criar os cenários 
// e expect para validar os resultados)
const { test, expect } = require('@playwright/test');
//const dados = require('../../fixtures/dados-teste');: Vai até o arquivo da pasta fixtures/ 
// (voltando duas pastas com ../../) e guarda todo o conteúdo exportado dentro da constante dados
const dados = require('../../fixtures/dados-teste');

//test.describe('...', () => { ... }): Cria uma suíte agrupadora para organizar todos os 
// cenários de regras de alçada juntos no relatório
test.describe('Regras de Alçada — Solicitação de Reembolso', () => {

    //Define cada cenário individual que o Playwright vai executar
    test('Deve aprovar automaticamente valor até R$ 100 com comprovante', async () => {
        //Navega dentro da constante dados, entra no objeto reembolsoAprovado e lê o campo valor (90.00)
        expect(dados.reembolsoAprovado.valor).toBeLessThanOrEqual(100);
        expect(dados.reembolsoAprovado.possuiComprovante).toBe(true);
    });

    //Define cada cenário individual que o Playwright vai executar
    test('Deve reprovar solicitação sem comprovante', async () => {
        expect(dados.reembolsoSemComprovante.possuiComprovante).toBe(false);
    });

});