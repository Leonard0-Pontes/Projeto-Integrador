const tokenTeste = 'header.eyJzdWIiOjEsImZ1bmNhbyI6IkFsdW5vIn0.signature';

function preencherCadastro(senha, confirmacao) {
    cy.get('#nomeFull').type('Ana Silva');
    cy.get('#email').type('ana@example.com');
    cy.get('#senha').type(senha);
    cy.get('#confSenha').type(confirmacao);
    cy.get('#funcao').select('Aluno');
    cy.get('#curso').type('Computação');
    cy.get('#periodo').select('Primeiro');
}

describe('Autenticação', () => {
    it('armazena o token e redireciona após login bem-sucedido', () => {
        cy.intercept('GET', 'http://localhost:3000/**', {
            statusCode: 200,
            body: [],
        });

        cy.intercept('POST', 'http://localhost:3000/auth/login', {
            statusCode: 200,
            body: { accessToken: tokenTeste },
        }).as('login');

        cy.visit('/login.html');
        cy.get('#email').type('ana@example.com');
        cy.get('#senha').type('senha-segura');
        cy.get('#loginForm').submit();

        cy.wait('@login').its('request.body').should('deep.equal', {
            email: 'ana@example.com',
            senha: 'senha-segura',
        });

        cy.location('pathname').should('eq', '/index.html');
        cy.window()
            .its('sessionStorage')
            .invoke('getItem', 'token')
            .should('eq', tokenTeste);
    });

    it('exibe mensagem quando o login é recusado', () => {
        cy.intercept('POST', 'http://localhost:3000/auth/login', {
            statusCode: 401,
            body: { message: 'Não autorizado' },
            delay: 500,
        }).as('login');

        cy.on('window:alert', mensagem => {
            expect(mensagem).to.equal('E-mail ou senha inválidos.');
        });

        cy.visit('/login.html');
        cy.get('#email').type('ana@example.com');
        cy.get('#senha').type('senha-incorreta');
        cy.get('#loginForm').submit();

        cy.get('#loginSubmit').should('be.disabled').and('have.attr', 'aria-busy', 'true');
        cy.get('#loginSubmit [data-submit-label]').should('have.text', 'Entrando...');
        cy.get('#loginSubmit .spinner-border').should('be.visible');

        cy.wait('@login');
        cy.get('#loginSubmit').should('not.be.disabled').and('not.have.attr', 'aria-busy');
        cy.get('#loginSubmit [data-submit-label]').should('have.text', 'Entrar');
        cy.get('#loginSubmit .spinner-border').should('not.be.visible');
        cy.location('pathname').should('eq', '/login.html');
    });

    it('não envia cadastro quando as senhas divergem', () => {
        cy.intercept('POST', '**/usuario').as('cadastro');

        cy.on('window:alert', mensagem => {
            expect(mensagem).to.equal('As senhas não coincidem.');
        });

        cy.visit('/cadastro.html');
        preencherCadastro('senha-um', 'senha-dois');
        cy.get('#cadastroForm').submit();

        cy.get('@cadastro.all').should('have.length', 0);
        cy.location('pathname').should('eq', '/cadastro.html');
    });

    it('envia cadastro válido e retorna para o login', () => {
        cy.intercept('POST', 'http://localhost:3000/usuario', {
            statusCode: 201,
            body: { id: 42, email: 'ana@example.com' },
            delay: 500,
        }).as('cadastro');

        cy.on('window:alert', mensagem => {
            expect(mensagem).to.equal('Cadastro realizado. Faça login para continuar.');
        });

        cy.visit('/cadastro.html');
        preencherCadastro('senha-segura', 'senha-segura');
        cy.get('#cadastroForm').submit();

        cy.get('#cadastroSubmit').should('be.disabled').and('have.attr', 'aria-busy', 'true');
        cy.get('#cadastroSubmit [data-submit-label]').should('have.text', 'Cadastrando...');
        cy.get('#cadastroSubmit .spinner-border').should('be.visible');

        cy.wait('@cadastro').its('request.body').should('deep.equal', {
            nome: 'Ana Silva',
            email: 'ana@example.com',
            senha: 'senha-segura',
            funcao: 'Aluno',
            curso: 'Computação',
            periodo: 'Primeiro',
        });

        cy.location('pathname').should('eq', '/login.html');
    });

    it('redireciona ao login ao abrir a central sem token', () => {
        cy.visit('/index.html');

        cy.location('pathname').should('eq', '/login.html');
    });
});