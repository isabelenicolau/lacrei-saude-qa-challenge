# Lacrei Saúde — Desafio Técnico de QA

![Cypress E2E Tests](https://github.com/isabelenicolau/lacrei-saude-qa-challenge/actions/workflows/cypress.yml/badge.svg)

Repositório do desafio técnico de Quality Assurance (QA) para a plataforma **Lacrei Saúde** (`paciente-staging.lacreisaude.com.br`). O projeto contempla testes funcionais (BDD/Gherkin), testes não funcionais (acessibilidade, desempenho e responsividade), gestão de bugs e melhorias, automação E2E com **Cypress + Cucumber** e pipeline de **CI/CD no GitHub Actions**.

## Documentação
- **[Acessar Documentação Completa no Notion](https://isabelenicolau.notion.site/Desafio-T-cnico-QA-Lacrei-Sa-de-Isabele-Nicolau-Ribeiro-4362bee9aed880a38b3fe8f1b3016855?source=copy_link)** — evidências visuais, checklists manuais, relatórios de Lighthouse/DevTools, plano teórico de carga e registro de bugs e melhorias.
- **[Plano de Testes](docs/plano-de-testes.md)** — objetivo, escopo, estratégia, critérios e riscos.

---

## Cobertura do Desafio

| Frente de Teste | O que foi entregue |
| :--- | :--- |
| **Casos de Teste (Gherkin)** | Cenários em BDD cobrindo os fluxos principais: cadastro, login, busca de profissionais e contato. |
| **Automação E2E + CI/CD** | Testes automatizados de cadastro e busca com Cypress + Cucumber, rodando automaticamente no GitHub Actions (5/5 passando). |
| **Acessibilidade** | Auditoria via Lighthouse (verificação de nota ≥ 90) combinada com checklist manual. |
| **Desempenho** | Medição via Lighthouse e Chrome DevTools nas operações críticas, plano teórico de testes de carga e análise crítica. |
| **Responsividade** | Validação em viewports Desktop e Mobile, verificando ausência de quebras críticas de layout. |
| **Gestão de Bugs e Melhorias** | Registro estruturado com severidade, ambiente, passos para reprodução e evidências. |

---

## Tecnologias Utilizadas
* [Cypress](https://www.cypress.io/) — Automação de testes End-to-End (E2E)
* [@badeball/cypress-cucumber-preprocessor](https://github.com/badeball/cypress-cucumber-preprocessor) — Escrita e execução de cenários em Gherkin (BDD)
* [GitHub Actions](https://github.com/features/actions) — Integração Contínua (CI/CD)
* **Chrome DevTools & Lighthouse** — Análise de desempenho, acessibilidade e responsividade
* **Notion** — Documentação centralizada e gestão de evidências

---

## Estrutura do Projeto
```text
├── .github/
│   └── workflows/
│       └── cypress.yml                      # Pipeline de CI/CD com upload de screenshots
├── cypress/
│   ├── e2e/
│   │   ├── busca.feature                    # Cenários BDD de busca de profissionais
│   │   ├── busca.js                         # Step definitions da busca
│   │   ├── cadastro.feature                 # Cenários BDD de cadastro
│   │   └── cadastro.js                      # Step definitions do cadastro
│   └── support/
│       ├── commands.js                      # Comando customizado cy.login()
│       └── e2e.js                           # Configurações globais de suporte do Cypress
├── docs/
│   ├── plano-de-testes.md                   # Plano de testes do projeto
│   └── features/                            # Features documentadas em BDD (login e contato)
├── .cypress-cucumber-preprocessorrc.json    # Configuração do pré-processador Cucumber
├── cypress.config.js                        # Configuração do Cypress
└── package.json
```

---

## Como Executar Localmente

### Pré-requisitos
* Node.js (v18 ou superior)
* npm

### Passo a passo
1. **Clone o repositório:**
   ```bash
   git clone https://github.com/isabelenicolau/lacrei-saude-qa-challenge.git
   cd lacrei-saude-qa-challenge
   ```

2. **Instale as dependências:**
   ```bash
      npm install
   ```

3. **Configure as credenciais de teste:**
   Crie um arquivo `cypress.env.json` na raiz do projeto (este arquivo está no `.gitignore` e não é versionado):
   ```json
   {
     "USER_EMAIL": "seu-email-de-teste@exemplo.com",
     "USER_PASSWORD": "sua-senha-de-teste"
   }
   ```

4. **Execute os testes:**
   * Modo interativo (interface gráfica):
     ```bash
     npx cypress open
     ```
   * Modo headless (terminal):
     ```bash
     npx cypress run
     ```

---

## CI/CD (GitHub Actions)
O workflow `.github/workflows/cypress.yml` executa toda a suíte automaticamente a cada `push` ou `pull_request` na branch `main`:
* **Segurança:** as credenciais são injetadas exclusivamente via **GitHub Repository Secrets** (`CYPRESS_USER_EMAIL` e `CYPRESS_USER_PASSWORD`), evitando exposição no código.
* **Evidências:** screenshots geradas durante a execução são salvas como artefato (`cypress-screenshots`) na aba **Actions**.

---

## Relato de Uso de IA
Durante o desenvolvimento deste desafio, utilizei ferramentas de Inteligência Artificial (Gemini) como apoio técnico e acelerador de produtividade, mantendo a validação prática e o senso crítico de QA em todas as etapas:

- **Onde a IA auxiliou:** depuração de erros de seletores e sincronização no Cypress/Cucumber, estruturação do workflow do GitHub Actions com upload de artefatos, organização do README e revisão textual de relatórios de bugs e melhorias.
- **Validação e decisão humana:** todos os testes exploratórios, medições no Lighthouse/DevTools, validações manuais de acessibilidade e responsividade, definição de severidade dos bugs e verificação real do comportamento da aplicação em staging foram executados e validados manualmente. Sugestões da IA que não condiziam com o comportamento real da interface foram descartadas e ajustadas conforme a inspeção real do DOM.

## Autora

**Isabele Nicolau Ribeiro** · [LinkedIn](https://www.linkedin.com/in/isabele-nicolau/) · [GitHub](https://github.com/isabelenicolau)

