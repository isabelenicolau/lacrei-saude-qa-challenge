import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

const SELECTORS = {
    campoBusca: '#campo-de-busca',
    submit: 'Pesquisar',
    button: 'Agendar consulta',
    resultadoBusca: 'Não encontramos o que você procura.',
};

Given('que estou autenticado na plataforma', () => {
    cy.login();
    cy.visit('https://paciente-staging.lacreisaude.com.br/saude/paciente/profissionais/buscar/');
});

When('pesquiso pela especialidade {string}', (Psicologia) => {
    cy.get(SELECTORS.campoBusca).should('be.visible').clear().type(Psicologia);
    cy.contains('button', SELECTORS.submit).click(); 
});

Then('deve exibir o nome do profissional', () => {
    cy.contains('Dra Robert Test').should('be.visible');
});

Then('o botão "Agendar consulta"', () => {
    cy.contains('button', SELECTORS.button).click(); 
});

When('realizo a busca com o campo vazio', () => {
    cy.contains('button', SELECTORS.submit).click(); 
});

Then('devo visualizar a lista de profissionais disponíveis', () => {
    cy.contains('button', SELECTORS.button).should('be.visible')
});

When('pesquiso por um termo inexistente {string}', (EspecialidadeInexistente) => {
    cy.get(SELECTORS.campoBusca).should('be.visible').clear().type(EspecialidadeInexistente);
    cy.contains('button', SELECTORS.submit).click()
});

Then('devo visualizar um feedback informando que nenhum profissional foi encontrado', () => {
    cy.contains('Não encontramos o que você procura.').should('be.visible');
});

