// Dia 3: Trabalhando com Objetos e JSON (Massa de Dados da Squad)
//objeto solicitacaoReembolso
const solicitacaoReembolso = {
    idSolicitacao: 1042,
    colaborador: "Danya",
    cargo: "Junior",
    valor: 150.00,
    possuiComprovante: true,
    historicoAprovacao: ["Enviado", "Em Análise"]
};

console.log("=== Dados da Solicitação (Objeto JSON) ===");
console.log("ID:", solicitacaoReembolso.idSolicitacao);
console.log("Colaborador:", solicitacaoReembolso.colaborador);
console.log("Valor:", solicitacaoReembolso.valor);

// Validando regra de negócio com base no objeto
if (solicitacaoReembolso.valor > 100 && solicitacaoReembolso.cargo === "Junior") {
    console.log("Status do Teste: Encaminhado para o Gestor.");
} else {
    console.log("Status do Teste: Liberado.");
}