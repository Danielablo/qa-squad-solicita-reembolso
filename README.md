
# 🧪 Suíte de Automação de QA — Squad Solicitação de Reembolso

Este repositório contém a suíte completa de testes automatizados (API e Web) desenvolvida com **Playwright** e **JavaScript**, cobrindo o fluxo de solicitação e validação de reembolso da Squad.

![Playwright Tests](https://github.com/Danielablo/qa-squad-solicita-reembolso/actions/workflows/playwright.yml/badge.svg)

## 🚀 Tecnologias Utilizadas
- **Node.js** (Ambiente de execução)
- **Playwright** (Framework de automação de testes)
- **JavaScript (ES6+)** (Lógica dos scripts)
- **Git & GitHub** (Versionamento e integração)

## 📁 Estrutura do Projeto
```text
qa-squad-solicita-reembolso/
├── dia1.js ... dia4.js      # Lógica e regras funcionais de negócio (Semana 1)
├── tests/                   # Suíte de testes automatizados com Playwright (Semana 2)
│   ├── reembolso.spec.js        # Teste local de alçada e aprovação de valor
│   ├── reembolso-junior.spec.js # Teste de regra de bloqueio por cargo
│   ├── api-reembolso.spec.js    # Teste de API (GET - Consulta)
│   ├── api-usuario.spec.js      # Teste de API (GET - Contrato de Usuário)
│   ├── api-post-reembolso.spec.js # Teste de API (POST - Envio de dados)
│   ├── api-post-usuario.spec.js   # Teste de API (POST - Cadastro de Usuário)
│   ├── web-login.spec.js        # Teste Web (Jornada positiva de login)
│   └── web-login-invalido.spec.js# Teste Web (Cenário negativo/erro de tela)
├── playwright.config.js     # Configurações globais do Playwright
└── package.json             # Dependências do projeto