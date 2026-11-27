// Dia 4: Funções e Simulação Assíncrona (Async/Await)

// 1. Função utilitária assíncrona (simula o tempo de resposta de uma API)
function simularEsperaApi(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// 2. Função de validação de reembolso que já aprendemos
function avaliarReembolso(pedido) {
    if (!pedido.possuiComprovante) {
        return "REPROVADO — Comprovante ausente";
    }
    if (pedido.cargo === "Junior" && pedido.valor > 200.00) {
        return "BLOQUEADO — Júnior acima do limite de R$ 200";
    }
    if (pedido.valor <= 100.00) {
        return "APROVADO AUTOMATICAMENTE";
    }
    return "ENCAMINHADO PARA O GESTOR";
}

// 3. Função principal assíncrona que processa os pedidos simulando o servidor
async function processarLoteDePedidos() {
    console.log("=== Iniciando Processamento de Pedidos da Squad ===");

    const pedidos = [
        { id: 101, colaborador: "Ana", cargo: "Junior", valor: 50.00, possuiComprovante: true },
        { id: 102, colaborador: "Carlos", cargo: "Junior", valor: 250.00, possuiComprovante: true },
        { id: 103, colaborador: "Beatriz", cargo: "Senior", valor: 150.00, possuiComprovante: false }
    ];

    for (const pedido of pedidos) {
        console.log(`\nProcessando pedido #${pedido.id} de ${pedido.colaborador}...`);
        
        // Aguarda 1 segundo simulando uma requisição de rede (API)
        await simularEsperaApi(1000); 

        const resultado = avaliarReembolso(pedido);
        console.log(`Resultado do Pedido #${pedido.id}: ${resultado}`);
    }

    console.log("\n=== Processamento Concluído com Sucesso! ===");
}

// Executando a função assíncrona
processarLoteDePedidos();