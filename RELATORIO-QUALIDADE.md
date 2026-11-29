# 📊 Relatório Executivo de Qualidade — Squad Solicitação de Reembolso

- **Squad:** Solicitação de Reembolso
- **Feature / História Avaliada:** Solicitação e Alçada de Reembolso de Despesas
- **Ambiente de Execução:** Node.js, Playwright (`@playwright/test`) e GitHub Actions (`ubuntu-latest`)
- **Parecer Final:** **APROVADO PARA RELEASE — GO**

---

## 1. Cobertura de Testes por Camada

| Camada | Escopo / Arquivos | Tag | Status |
| :--- | :--- | :--- | :--- |
| **Regras de Negócio** | Regras de alçada, limites por valor/cargo e obrigatoriedade de comprovante (`tests/regras/`) | `@regressao` | Passed |
| **API REST** | Consultas (`GET 200`) e criação de registros (`POST 201`) (`tests/api/`) | `@smoke` / `@api` | Passed |
| **Interface Web** | Fluxos de login, validações de tela, POM e mocks de rede (`tests/web/`) | `@smoke` / `@regressao` | Passed |

---

## 2. Riscos Críticos Mitigados

* **Envio sem comprovante obrigatório:** Validação de que solicitações sem anexo são reprovadas independentemente do valor.
* **Violação de alçada por cargo/valor:** Garantia de que solicitações de funcionários Júnior acima de R$ 200,00 sejam bloqueadas e valores até R$ 100,00 com comprovante sigam a regra de aprovação automática.
* **Indisponibilidade ou falha da API (`Status 500`):** Simulação de erro no servidor via `page.route` para assegurar que a interface não exiba dados inconsistentes quando a rede falhar.

---

## 3. Evidências e Rastreabilidade

* Execuções automatizadas disparadas a cada `push` e `pull_request` na branch `main` via GitHub Actions (`.github/workflows/playwright.yml`).
* Coleta automática de `screenshot` (`only-on-failure`), `video` (`retain-on-failure`) e `trace` para depuração no Trace Viewer.