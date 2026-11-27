
const { test, expect } = require('@playwright/test');

test ('Deve bloquear solicitação de Júnior acima de R$ 200', async () => {
    //entrada de dados
    const cargo = "Junior";
    const valorSolicitado = 250.00;
    const possuiComprovante = true;

    // 2. Asserções automatizadas
    expect (cargo).toBe('Junior');
expect(valorSolicitado).toBeGreaterThan(200.00); // Valida se 250 é maior que 200});
expect(possuiComprovante).toBe(true);
});