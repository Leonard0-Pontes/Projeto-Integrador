const API_URL = 'http://localhost:3000';
const tokenTeste = 'header.eyJzdWIiOjEsImZ1bmNhbyI6IkFsdW4ifQ.signature';

function visitarDashboard(token = tokenTeste) {
    cy.visit('/dashboard.html', {
        onBeforeLoad(window) {
            if (token) {
                window.sessionStorage.setItem('token', token);
            }
        },
    });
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

        visitarDashboard();

        cy.wait('@indicadores').its('request.headers.authorization')
            .should('eq', `Bearer ${tokenTeste}`);

        cy.get('#total-pendentes').should('have.text', '4');
        cy.get('#total-monitorias-hoje').should('have.text', '2');
        cy.get('#total-monitores-ativos').should('have.text', '5');
        cy.get('#grafico-atendimentos > div').should('have.length', 2);
        cy.contains('#ultimas-solicitacoes', 'Dúvida de geometria').should('be.visible');
        cy.contains('#ultimas-solicitacoes', 'Ana').should('be.visible');
    });

    it('mostra mensagem de acesso restrito quando a API responde 403', () => {
        cy.intercept('GET', `${API_URL}/dashboard/indicadores`, {
            statusCode: 403,
            body: { message: 'Apenas administradores acessam o dashboard.' },
        }).as('indicadores');

        visitarDashboard();
        cy.wait('@indicadores');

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

        visitarDashboard();
        cy.wait('@indicadores');

        cy.location('pathname').should('eq', '/login.html');
        cy.window()
            .its('sessionStorage')
            .invoke('getItem', 'token')
            .should('be.null');
    });
});