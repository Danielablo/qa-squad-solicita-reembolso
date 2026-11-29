// Dia 13: Page Object Model (POM) — Mapeamento da Tela de Login
//Cria um molde reutilizável que representa a tela de Login
class LoginPage {
    //É executado automaticamente quando criamos uma nova instância da página (new LoginPage(page))
    //recebe o page do Playwright e guarda todos os seletores em this.nomeDoElemento
    constructor(page) {
        this.page = page;
        // Mapeamento dos elementos (Locators) da tela
        //this.: Significa "desta página". Permite acessar os elementos mapeados dentro 
        // dos métodos (this.campoUsuario.fill(...))
        this.campoUsuario = page.getByLabel('Username');
        this.campoSenha = page.getByLabel('Password');
        this.botaoLogin = page.getByRole('button', { name: 'Login' });
        this.tituloAreaSegura = page.getByRole('heading', { name: 'Secure Area', exact: true });
        this.mensagemErroSenha = page.getByText('Your password is invalid!');
    }

    // Ações que o usuário executa na página
    //async realizarLogin(usuario, senha): Encapsula os 3 passos (preencher usuário, preencher senha 
    // e clicar) em um único método legível
    async acessar() {
        await this.page.goto('https://the-internet.herokuapp.com/login');
    }

    async realizarLogin(usuario, senha) {
        await this.campoUsuario.fill(usuario);
        await this.campoSenha.fill(senha);
        await this.botaoLogin.click();
    }
}

module.exports = { LoginPage };