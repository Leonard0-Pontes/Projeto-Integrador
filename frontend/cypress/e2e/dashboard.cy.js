const API_URL = 'http://localhost:3000';
const tokenTeste = 'header.eyJzdWIiOjEsImZ1bmNhbyI6IkFsdW4ifQ.signature';
const usuariosMock = [
    { id: 1, nome: 'Admin', funcao: 'Monitor', ativo: true },
    { id: 2, nome: 'Ana', funcao: 'Aluno', ativo: true },
    { id: 3, nome: 'Bruno', funcao: 'Monitor', ativo: false },
];
const disciplinasMock = [
    { id: 7, nome: 'Matemática', ativo: true },
    { id: 8, nome: 'Banco de Dados', ativo: false },
];

function visitarDashboard(token = tokenTeste, confirmarExclusao = false) {
    cy.visit('/dashboard.html', {
        onBeforeLoad(window) {
            if (token) {
                window.sessionStorage.setItem('token', token);
            }
            if (confirmarExclusao) {
                window.confirm = () => true;
            }
        },
    });
}

function interceptarListasAdmin() {
    cy.intercept('GET', `${API_URL}/usuario`, {
        statusCode: 200,
        body: usuariosMock,
    }).as('usuariosAdmin');
    cy.intercept('GET', `${API_URL}/disciplina/admin`, {
        statusCode: 200,
        body: disciplinasMock,
    }).as('disciplinasAdmin');
}

describe('Dashboard', () => {
    it('renderiza indicadores, gráfico e solicitações recentes', () => {
        cy.intercept('GET', `${API_URL}/dashboard/indicadores`, {
            statusCode: 200,
            body: {
                solicitacoesPendentes: 4,
                monitoriasHoje: 2,
                monitoresAtivos: 5,
                atendimentosPorDia: [
                    { data: '2026-12-01', total: 1 },
                    { data: '2026-12-02', total: 3 },
                ],
                ultimasSolicitacoes: [{
                    id: 10,
                    assunto: 'Dúvida de geometria',
                    status: 'Pendente',
                    criado_em: '2026-12-01T10:00:00.000Z',
                    aluno: { nome: 'Ana' },
                    disciplina: { nome: 'Geometria' },
                }],
            },
        }).as('indicadores');
        interceptarListasAdmin();

        visitarDashboard();

        cy.wait('@indicadores').its('request.headers.authorization')
            .should('eq', `Bearer ${tokenTeste}`);

        cy.get('#total-pendentes').should('have.text', '4');
        cy.get('#total-monitorias-hoje').should('have.text', '2');
        cy.get('#total-monitores-ativos').should('have.text', '5');
        cy.get('#grafico-atendimentos > div').should('have.length', 2);
        cy.contains('#ultimas-solicitacoes', 'Dúvida de geometria').should('be.visible');
        cy.contains('#ultimas-solicitacoes', 'Ana').should('be.visible');
        cy.wait(['@usuariosAdmin', '@disciplinasAdmin']);
        cy.get('#lista-usuarios-admin').should('contain.text', 'Admin')
            .and('contain.text', 'Aluno')
            .and('contain.text', 'Ativo')
            .and('contain.text', 'Inativo');
        cy.get('#lista-usuarios-admin [data-usuario-id="2"]')
            .should('contain.text', 'Excluir');
        cy.get('#lista-usuarios-admin [data-usuario-id="3"]')
            .should('not.exist');
        cy.get('#lista-disciplinas-admin').should('contain.text', 'Matemática')
            .and('contain.text', 'Banco de Dados')
            .and('contain.text', 'Ativo')
            .and('contain.text', 'Inativo');
    });

    it('mostra mensagem de acesso restrito quando a API responde 403', () => {
        cy.intercept('GET', `${API_URL}/dashboard/indicadores`, {
            statusCode: 403,
            body: { message: 'Apenas administradores acessam o dashboard.' },
        }).as('indicadores');
        interceptarListasAdmin();

        visitarDashboard();
        cy.wait('@indicadores');
        cy.wait(['@usuariosAdmin', '@disciplinasAdmin']);

        cy.get('#rodape-atualizacao')
            .should('have.text', 'Acesso restrito a administradores.');
        cy.get('#total-pendentes').should('have.text', '—');
        cy.get('#grafico-atendimentos')
            .should('contain.text', 'Sem permissão para visualizar.');
    });

    it('limpa o token e redireciona ao login quando a sessão expirou', () => {
        cy.intercept('GET', `${API_URL}/dashboard/indicadores`, {
            statusCode: 401,
            body: { message: 'Não autorizado' },
        }).as('indicadores');
        interceptarListasAdmin();

        visitarDashboard();
        cy.wait('@indicadores');

        cy.location('pathname').should('eq', '/login.html');
        cy.window()
            .its('sessionStorage')
            .invoke('getItem', 'token')
            .should('be.null');
    });

    it('desativa usuário pelo botão Excluir e atualiza o estado na tabela', () => {
        let usuarios = usuariosMock;
        cy.intercept('GET', `${API_URL}/dashboard/indicadores`, {
            statusCode: 200,
            body: {
                solicitacoesPendentes: 0,
                monitoriasHoje: 0,
                monitoresAtivos: 0,
                atendimentosPorDia: [],
                ultimasSolicitacoes: [],
            },
        }).as('indicadores');
        cy.intercept('GET', `${API_URL}/usuario`, (request) => {
            request.reply({ statusCode: 200, body: usuarios });
        }).as('usuariosAdmin');
        cy.intercept('GET', `${API_URL}/disciplina/admin`, {
            statusCode: 200,
            body: disciplinasMock,
        }).as('disciplinasAdmin');
        cy.intercept('PATCH', `${API_URL}/usuario/2`, (request) => {
            usuarios = usuarios.map((usuario) =>
                usuario.id === 2 ? { ...usuario, ativo: false } : usuario,
            );
            request.reply({ statusCode: 200, body: { id: 2, ativo: false } });
        }).as('excluirUsuario');

        visitarDashboard(tokenTeste, true);
        cy.wait(['@indicadores', '@usuariosAdmin', '@disciplinasAdmin']);
        cy.get('#lista-usuarios-admin [data-usuario-id="2"]').click();

        cy.wait('@excluirUsuario')
            .its('request.headers.authorization')
            .should('eq', `Bearer ${tokenTeste}`);
        cy.wait('@usuariosAdmin');
        cy.get('#lista-usuarios-admin').contains('tr', 'Ana')
            .should('contain.text', 'Inativo');
        cy.get('#lista-usuarios-admin [data-usuario-id="2"]')
            .should('not.exist');
    });

    it('desativa disciplina pelo botão Excluir e atualiza o estado na tabela', () => {
        let disciplinas = disciplinasMock;
        cy.intercept('GET', `${API_URL}/dashboard/indicadores`, {
            statusCode: 200,
            body: {
                solicitacoesPendentes: 0,
                monitoriasHoje: 0,
                monitoresAtivos: 0,
                atendimentosPorDia: [],
                ultimasSolicitacoes: [],
            },
        }).as('indicadores');
        cy.intercept('GET', `${API_URL}/usuario`, {
            statusCode: 200,
            body: usuariosMock,
        }).as('usuariosAdmin');
        cy.intercept('GET', `${API_URL}/disciplina/admin`, (request) => {
            request.reply({ statusCode: 200, body: disciplinas });
        }).as('disciplinasAdmin');
        cy.intercept('PATCH', `${API_URL}/disciplina/7`, (request) => {
            disciplinas = disciplinas.map((disciplina) =>
                disciplina.id === 7 ? { ...disciplina, ativo: false } : disciplina,
            );
            request.reply({ statusCode: 200, body: { id: 7, ativo: false } });
        }).as('excluirDisciplina');

        visitarDashboard(tokenTeste, true);
        cy.wait(['@indicadores', '@usuariosAdmin', '@disciplinasAdmin']);
        cy.get('#lista-disciplinas-admin [data-disciplina-id="7"]').click();

        cy.wait('@excluirDisciplina')
            .its('request.headers.authorization')
            .should('eq', `Bearer ${tokenTeste}`);
        cy.wait('@disciplinasAdmin');
        cy.get('#lista-disciplinas-admin').contains('tr', 'Matemática')
            .should('contain.text', 'Inativo');
        cy.get('#lista-disciplinas-admin [data-disciplina-id="7"]')
            .should('not.exist');
    });
});