//não executa nenhum teste; apenas guarda e exporta os objetos que os testes vão consumir.
module.exports = {
    usuarioValido: {
        username: 'tomsmith',
        password: 'SuperSecretPassword!'
    },
    usuarioInvalido: {
        username: 'tomsmith',
        password: 'SenhaErrada'
    },
    reembolsoAprovado: {
        valor: 90.00,
        possuiComprovante: true
    },
    reembolsoSemComprovante: {
        valor: 50.00,
        possuiComprovante: false
    }
};