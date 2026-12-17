import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

const SELECTORS = {
    firstName: '#firstName',
    lastName: '#lastName',
    email: '#email',
    email2: '#email2',
    password1: '#password1',
    password2: '#password2',
    acceptedPrivacyDocument: '#acceptedPrivacyDocument',
    is18YearsOldOrMore: '#is18YearsOldOrMore',
    submit: 'Cadastrar',
};

Given('que estou na página de cadastro', () => {
    cy.visit('https://paciente-staging.lacreisaude.com.br/saude/paciente/cadastrar/');
});

When('preencho os dados obrigatórios de cadastro com um e-mail único', () => {
    const emailUnico = `qa.desafio.${Date.now()}@teste.com`;
    const senhaValida = 'Teste@123';

    cy.get(SELECTORS.firstName).should('be.visible').clear().type('QA');
    cy.get(SELECTORS.lastName).should('be.visible').clear().type('Automacao');
    cy.get(SELECTORS.email).should('be.visible').clear().type(emailUnico);
    cy.get(SELECTORS.email2).should('be.visible').clear().type(emailUnico);
    cy.get(SELECTORS.password1).should('be.visible').clear().type(senhaValida, {log: false});
    cy.get(SELECTORS.password2).should('be.visible').clear().type(senhaValida, {log: false});

});

When('aceito os termos de uso', () => {
  cy.get(SELECTORS.acceptedPrivacyDocument).check({ force: true });

});

When('política de privacidade', () => {
    cy.get(SELECTORS.is18YearsOldOrMore).check({ force: true });
});

When('clico no botão cadastrar', () => {
    cy.contains('button', SELECTORS.submit).click();
});

Then('o cadastro deve ser concluído com sucesso', () => {
    cy.contains('Estamos quase lá...').should('be.visible');
    cy.contains('enviamos um link de verificação para o e-mail cadastrado').should('be.visible');
    cy.contains('button', 'Voltar ao login').should('be.visible');
});


When('preencho os dados de cadastro com uma senha fraca', () => {
    const emailUnico = `qa.desafio.${Date.now()}@teste.com`;
    const senhaFraca = 'Teste123'

    cy.get(SELECTORS.firstName).should('be.visible').clear().type('QA');
    cy.get(SELECTORS.lastName).should('be.visible').clear().type('Automacao');
    cy.get(SELECTORS.email).should('be.visible').clear().type(emailUnico);
    cy.get(SELECTORS.email2).should('be.visible').clear().type(emailUnico);
    cy.get(SELECTORS.password1).should('be.visible').clear().type(senhaFraca , {log: false});
    cy.get(SELECTORS.password2).should('be.visible').clear().type(senhaFraca , {log: false});

});

Then('devo visualizar uma mensagem indicando os requisitos de senha', () => {
    cy.get('#password1-criteria').should('be.visible');
    cy.get('#password1-criteria').should('contain', 'A senha deve conter, no mínimo:');
    cy.get('#password1-criteria svg[fill="error"]').should('have.length.greaterThan', 0);
});