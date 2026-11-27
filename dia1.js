// Mapeamento da História de Negócio da Squad
const valorSolicitado = 150.00; // Altere este valor para testar diferentes cenários!
const possuiComprovante = true; // true = sim, false = não

console.log("=== Analisando Solicitação de Reembolso ===");
console.log("Valor:", valorSolicitado);
console.log("Possui Comprovante?:", possuiComprovante);

// Regra 03: Sem comprovante, é reprovado direto
if (!possuiComprovante) {
    console.log("Resultado: REPROVADO (Comprovante obrigatório ausente)");
} 
// Regra 01: Até R$ 100 com comprovante = Aprovação Automática
else if (valorSolicitado <= 100.00) {
    console.log("Resultado: APROVADO AUTOMATICAMENTE");
} 
// Regra 02: Acima de R$ 100 com comprovante = Aprovação Manual do Gestor
else {
    console.log("Resultado: ENCAMINHADO PARA APROVAÇÃO DO GESTOR");
}