
// Dia 6: Exemplo Guiado com Playwright

//Importa as ferramentas oficiais do pacote do Playwright para avisar o arquivo de onde vêm as funções que vão gerenciar os testes.
//const { test, expect }:O que faz: Extrai duas funções específicas da biblioteca do Playwright:
//test: A função principal que cria e roda o bloco de teste.
//expect: A função de asserção que faz a checagem (validação) se o resultado foi o esperado.
const { test, expect } = require('@playwright/test');

//Declara o início de um cenário de teste. O texto entre aspas é a descrição funcional do que estamos testando 
//(aparece no relatório da squad se passou ou falhou).
//async Uma função assíncrona sem nome (arrow function)
//Por que usamos: Testes de automação lidam com telas e chamadas de rede que levam tempo. 
// O Playwright exige que a função do teste seja async para permitir o uso de esperas
test('Deve validar aprovação automática de reembolso até R$ 100', async () => {
    // 1. Entrada de dados da regra da Squad - Define a nossa massa de dados de teste
    const valorSolicitado = 85.00;
    const possuiComprovante = true;

    // 2. Asserção automatizada (Web-First Assertion)
    //expect(possuiComprovante).toBe(true) sserção de igualdade direta (.toBe()). Avalia se variável possuiComprovante 
    // é exatamente igual true. Garante que teste só passa se regra do comp obrig for atendida
    //expect(valorSolicitado).toBeLessThanOrEqual(100.00). faz: Asserção de comparação numérico (toBeLessThanOrEqual significa 
    // "Ser Menor Ou Igual A"). Valida se valor de R$ 85,00 está dentro do limite da regra de apr automática (até R$ 100,00).
    expect(possuiComprovante).toBe(true);
    expect(valorSolicitado).toBeLessThanOrEqual(100.00);
});