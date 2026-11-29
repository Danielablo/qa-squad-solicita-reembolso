// Dia 7: Teste de API (GET) com Playwright
const { test, expect } = require('@playwright/test');

test('Deve consultar a lista de solicitações via API (GET)', async ({ request }) => {
    // 1. Faz uma requisição HTTP GET para uma API real de exemplo
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');

    // 2. Valida o status da resposta (esperamos status 200 OK)
    expect(response.status()).toBe(200);

    // 3. Converte o corpo da resposta para JSON
    const body = await response.json();

    // 4. Valida se os campos retornados no JSON estão corretos
    expect(body.id).toBe(1);
    expect(body.userId).toBeTruthy();
});