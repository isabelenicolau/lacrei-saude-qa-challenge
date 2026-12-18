# Plano de Testes — Lacrei Saúde (Ambiente de Staging)

## 1. Objetivo
Validar os fluxos críticos da jornada da pessoa paciente na plataforma Lacrei Saúde, garantindo o funcionamento esperado do cadastro, autenticação e busca por profissionais de saúde, com execução automatizada em pipeline de CI/CD.

## 2. Escopo

### Dentro do escopo (Automatizado — E2E)
* **Cadastro (`cypress/e2e/cadastro.feature`):** validação dos fluxos de criação de conta (2 cenários).
* **Busca de Profissionais (`cypress/e2e/busca.feature`):**
  * Busca por especialidade válida com retorno de profissionais disponíveis.
  * Busca com campo vazio exibindo profissionais disponíveis.
  * Busca por termo inexistente exibindo mensagem de feedback adequada.
* **Autenticação (`cy.login()`):** comando customizado reutilizável para acesso à área logada.

### Documentado em BDD (Não automatizado / Escopo futuro)
* **Login (`docs/features/login.feature`):** cenários detalhados em Gherkin.
* **Contato com Profissional (`docs/features/contatar.feature`):** cenários detalhados em Gherkin.

### Fora do escopo
* Testes de carga, performance e segurança ofensiva.
* Fluxos de backoffice ou painel exclusivo de profissionais.

## 3. Ambiente e Ferramentas
* **URL testada:** `https://paciente-staging.lacreisaude.com.br`
* **Automação E2E:** Cypress + Cucumber (`@badeball/cypress-cucumber-preprocessor`)
* **CI/CD:** GitHub Actions (execução automática a cada `push` e `pull_request` na branch `main`)
* **Gestão de Credenciais:** Variáveis de ambiente locais (`cypress.env.json`, ignorado no Git) e GitHub Repository Secrets (`CYPRESS_USER_EMAIL` e `CYPRESS_USER_PASSWORD`).

## 4. Estratégia de Testes
* **Escrita em BDD (Gherkin):** cenários legíveis em português para alinhamento entre negócio e QA.
* **Execução Headless no CI:** validação contínua em ambiente Linux (`ubuntu-latest`).
* **Evidências:** upload automático de screenshots como artefato no GitHub Actions em caso de falha.

## 5. Critérios de Entrada e Saída
* **Entrada:** ambiente de staging acessível e credenciais de teste válidas configuradas.
* **Saída:** 100% dos cenários automatizados passando (5/5) localmente e no pipeline do GitHub Actions, sem exposição de dados sensíveis.

## 6. Riscos e Mitigações
* **Instabilidade ou lentidão do ambiente de staging:** uso de comandos com retry automático do Cypress e validações baseadas em elementos visíveis/URL.
* **Exposição de credenciais:** bloqueio do `cypress.env.json` no `.gitignore` e injeção exclusiva via Secrets no CI.