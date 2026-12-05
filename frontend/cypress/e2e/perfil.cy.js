const API_URL = 'http://localhost:3000';
const tokenTeste = 'header.eyJzdWIiOjEsImZ1bmNhbyI6IkFsdW4ifQ.signature';

const perfil = {
    id: 12,
    nome: 'Ana Silva',
    email: 'ana@example.com',
    curso: 'Computação',
    periodo: 'Primeiro',
    funcao: 'Aluno',
};

const disciplinasDisponiveis = [
    { id: 3, nome: 'Cálculo I', codigo: 'MAT101' },
    { id: 4, nome: 'Física I', codigo: 'FIS101' },
];

function interceptarPerfil(disciplinasDoUsuario = disciplinasDisponiveis.slice(0, 1)) {
    cy.intercept('GET', `${API_URL}/usuario/me`, {
        statusCode: 200,
        body: perfil,
    }).as('perfil');

    cy.intercept('GET', `${API_URL}/usuario/me/disciplinas`, {
        statusCode: 200,
        body: disciplinasDoUsuario,
    }).as('disciplinasDoUsuario');

    cy.intercept('GET', `${API_URL}/disciplina`, {
        statusCode: 200,
        body: disciplinasDisponiveis,
    }).as('disciplinasDisponiveis');
}

function visitarPerfil(prepararJanela = () => {}) {
    cy.visit('/perfil.html', {
        onBeforeLoad(window) {
            window.sessionStorage.setItem('token', tokenTeste);
            prepararJanela(window);
        },
    });

    cy.wait('@perfil');
    cy.wait('@disciplinasDoUsuario');
    cy.wait('@disciplinasDisponiveis');
}

describe('Perfil', () => {
    it('exibe os dados do usuário e suas disciplinas', () => {
        interceptarPerfil();
        visitarPerfil();

        cy.get('#nome-usuario').should('have.text', 'Ana Silva');
        cy.get('#email-usuario').should('have.text', 'ana@example.com');
        cy.get('#curso-usuario').should('have.text', 'Computação');
        cy.get('#periodo-usuario').should('have.text', '1º período');
        cy.get('#funcao-usuario').should('have.text', 'Aluno');
        cy.get('#lista-disciplinas').should('contain.text', 'Cálculo I (MAT101)');

        cy.get('#disciplina-select option').should('have.length', 2);
    });

    it('adiciona uma disciplina à lista do usuário', () => {
        interceptarPerfil([]);
        cy.intercept('POST', `${API_URL}/usuario/me/disciplinas`, {
            statusCode: 201,
            body: { id: 4, nome: 'Física I', codigo: 'FIS101' },
        }).as('adicionarDisciplina');

        visitarPerfil();

        cy.get('#btn-adicionar-disciplina').click();
        cy.get('#form-adicionar-disciplina').should('be.visible');
        cy.get('#disciplina-select').select('4');
        cy.get('#btn-confirmar-disciplina').click();

        cy.wait('@adicionarDisciplina').then(({ request }) => {
            expect(request.headers.authorization).to.equal(`Bearer ${tokenTeste}`);
            expect(request.body).to.deep.equal({ disciplina_id: 4 });
        });

        cy.get('#lista-disciplinas').should('contain.text', 'Física I (FIS101)');
        cy.get('#mensagem-perfil')
            .should('contain.text', 'Disciplina adicionada à sua lista.');
        cy.get('#form-adicionar-disciplina').should('have.class', 'd-none');
    });

    it('remove uma disciplina após confirmação', () => {
        interceptarPerfil();
        cy.intercept('DELETE', `${API_URL}/usuario/me/disciplinas/3`, {
            statusCode: 204,
            body: '',
        }).as('removerDisciplina');

        visitarPerfil(window => {
            cy.stub(window, 'confirm').returns(true);
        });

        cy.get('#lista-disciplinas [aria-label="Remover Cálculo I"]').click();

        cy.wait('@removerDisciplina').its('request.method').should('eq', 'DELETE');
        cy.get('#lista-disciplinas').should('contain.text', 'Nenhuma disciplina adicionada.');
        cy.get('#mensagem-perfil')
            .should('contain.text', 'Disciplina removida da sua lista.');
    });

    it('exibe erro quando não consegue carregar o perfil', () => {
        cy.intercept('GET', `${API_URL}/usuario/me`, {
            statusCode: 500,
            body: { message: 'Falha ao carregar o perfil.' },
        }).as('perfil');

        cy.intercept('GET', `${API_URL}/usuario/me/disciplinas`, {
            statusCode: 200,
            body: [],
        }).as('disciplinasDoUsuario');

        cy.intercept('GET', `${API_URL}/disciplina`, {
            statusCode: 200,
            body: [],
        }).as('disciplinasDisponiveis');

        cy.visit('/perfil.html', {
            onBeforeLoad(window) {
                window.sessionStorage.setItem('token', tokenTeste);
            },
        });

        cy.wait('@perfil');
        cy.get('#mensagem-perfil')
            .should('contain.text', 'Falha ao carregar o perfil.');
    });
});