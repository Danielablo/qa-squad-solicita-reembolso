
const { test, expect } = require('@playwright/test');

// 1. Crie o objeto novoUsuario com name, username e email
test('Deve cadastrar um novo usuário via API (POST)',     
    { tag: ['@smoke', '@api'] },
    async ({ request }) => {
    const novoUsuario = {
        name:'Daniela',
        username:'userdani',
        email:'daniela@teste.com.br',
    };

    // 2. Faça a chamada await request.post('https://jsonplaceholder.typicode.com/users', { data: novoUsuario })
    const response = await request.post('https://jsonplaceholder.typicode.com/users', {
        data: novoUsuario
    });     
    // 3. Valide o status 201
    expect(response.status()).toBe(201);

    // 4. Converta em JSON e valide body.name === 'Daniela' e body.username === 'Danielablo'
    const body = await response.json();

    expect(body.name).toBe('Daniela');
    expect(body.username).toBe('userdani');
    expect(body.email).toBe('daniela@teste.com.br');
});