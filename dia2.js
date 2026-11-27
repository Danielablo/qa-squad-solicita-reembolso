const valorSolicitado = 101.00; // Teste com 85, 150 e 250!
const possuiComprovante = true;
const cargoFuncionario = "Junior";

console.log("=== Validação Sem Brechas de Reembolso ===");

// 1. Trava de Segurança (Comprovante)
if (!possuiComprovante) {
    console.log("Status: REPROVADO — Comprovante obrigatório ausente.");
}
// 2. Trava de Alçada (Júnior > 200 é Bloqueado)
else if (cargoFuncionario === "Junior" && valorSolicitado > 200.00) {
    console.log("Status: BLOQUEADO — Júnior não tem alçada para valores acima de R$ 200,00.");
}
// 3. Aprovação Automática (Até 100 para todos)
else if (valorSolicitado <= 100.00) {
    console.log("Status: APROVADO AUTOMATICAMENTE.");
}
// 4. Fluxo Normal (Acima de 100 até 200 para Jr, ou >100 para outros cargos)
else {
    console.log("Status: ENCAMINHADO PARA O GESTOR.");
}