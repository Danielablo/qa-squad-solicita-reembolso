//Dia 8: criando dados via api (post) com playwright
//O que faz: Importa e extrai do Playwright a função que cria o cenário de teste (test) e a função que faz as validações (expect).
const { test, expect } = require('@playwright/test');

//O que faz: Usa a fixture { request } do Playwright.Permite disparar requisições de rede HTTP puras 
// //(como no Postman), sem a necessidade de carregar elementos visuais de uma página web.
test('Deve criar uma nova solicitação de reembolso via API (POST)', 
     async ({ request }) => {

    //Cria um objeto JSON (que chamamos no mercado de Payload).    
    // 1. O payload corpo dos dados da requisição (massa de dados enviada no corpo da requisição)
    const novoReembolso = {
        title: 'Reembolso de Passagem',
        body: 'Solicitação re ferente ao envendo da Squad',
        userId: 1
    };
    
    //2. Dispara a requisição HTTP POST enviando o JSON no parâmetro data
    //Envia a requisição do tipo POST para a URL do servidor e aguarda a resposta.
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
        //O parâmetro data instrui o Playwright a pegar o nosso objeto novoReembolso, convertê-lo para o formato JSON 
        // //e anexá-lo no corpo da mensagem HTTP.
        data: novoReembolso
    });    

    // 3. Valida se a API respondeu com status 201 Created (Criado com Sucesso)
    //Valida o código HTTP de retorno.
    expect(response.status()).toBe(201);

    // 4. Valida se o objeto retornado contém o ID gerado pelo servidor
    //await response.json(): Transforma o retorno do servidor em um objeto manipulável
    const body = await response.json();
    //Valida se o campo id existe e tem um valor válido (diferente de nulo/vazio). 
    // Em testes de criação, o servidor costuma devolver o ID único gerado.
    expect(body.id).toBeTruthy();
    //Confirma que o título retornado pelo servidor bate exatamente com o que enviamos.
    expect(body.title).toBe('Reembolso de Passagem');
});