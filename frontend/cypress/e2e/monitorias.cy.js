const API_URL = 'http://localhost:3000';
const tokenAluno = 'header.eyJzdWIiOjEyLCJmdW5jYW8iOiJBbHVuIn0.signature';
const tokenMonitor = 'header.eyJzdWIiOjExLCJmdW5jYW8iOiJNb25pdG9yIn0.signature';

const monitoriaDisponivel = {
    id: 44,
    status: 'Marcada',
    solicitacao: { assunto: 'Revisão de Cálculo' },
    participante_atual: false,
    participantes_ativos: 2,
    limiteParticipantes: 10,
};

const monitoriaComInscricao = {
    ...monitoriaDisponivel,
    participante_atual: true,
    participantes_ativos: 3,
};

function visitarCentral(token, prepararJanela = () => {}) {
    cy.visit('/index.html', {
        onBeforeLoad(window) {
            window.sessionStorage.setItem('token', token);
            prepararJanela(window);
        },
    });
}

describe('Monitorias', () => {
    it('permite entrar e sair de uma monitoria disponível', () => {
        let chamadas = 0;

        cy.intercept('GET', `${API_URL}/monitorias/disponiveis`, request => {
            chamadas += 1;
            request.reply({
                statusCode: 200,
                body: chamadas === 2 ? [monitoriaComInscricao] : [monitoriaDisponivel],
            });
        }).as('listarDisponiveis');

        cy.intercept('POST', `${API_URL}/monitorias/44/participantes`, {
            statusCode: 201,
            body: { monitoria_id: 44, aluno_id: 12, ativo: true },
        }).as('entrar');

        cy.intercept('DELETE', `${API_URL}/monitorias/44/participantes`, {
            statusCode: 200,
            body: {},
        }).as('sair');

        visitarCentral(tokenAluno);
        cy.wait('@listarDisponiveis');

        cy.contains('#listaMonitorias', 'Revisão de Cálculo').should('be.visible');
        cy.contains('#listaMonitorias button', 'Entrar na monitoria').click();

        cy.wait('@entrar').its('request.headers.authorization')
            .should('eq', `Bearer ${tokenAluno}`);
        cy.wait('@listarDisponiveis');
        cy.contains('#listaMonitorias button', 'Sair da monitoria').should('be.visible');

        cy.contains('#listaMonitorias button', 'Sair da monitoria').click();
        cy.wait('@sair');
        cy.wait('@listarDisponiveis');
        cy.contains('#listaMonitorias button', 'Entrar na monitoria').should('be.visible');
    });

    it('desabilita a inscrição quando as vagas estão esgotadas', () => {
        cy.intercept('GET', `${API_URL}/monitorias/disponiveis`, {
            statusCode: 200,
            body: [{
                ...monitoriaDisponivel,
                participantes_ativos: 10,
                limiteParticipantes: 10,
            }],
        }).as('listarDisponiveis');

        visitarCentral(tokenAluno);
        cy.wait('@listarDisponiveis');

        cy.contains('#listaMonitorias button', 'Vagas esgotadas')
            .should('be.disabled');

        cy.get('@listarDisponiveis.all').should('have.length', 1);
    });

    it('permite ao monitor cancelar uma monitoria com justificativa', () => {
        const marcada = {
            id: 31,
            status: 'Marcada',
            solicitacao: { assunto: 'Monitoria de Física' },
        };
        const cancelada = { ...marcada, status: 'Cancelada' };
        let chamadasMinhas = 0;

        cy.intercept('GET', `${API_URL}/monitorias`, request => {
            chamadasMinhas += 1;
            request.reply({
                statusCode: 200,
                body: chamadasMinhas === 1 ? [marcada] : [cancelada],
            });
        }).as('minhasMonitorias');

        cy.intercept('GET', `${API_URL}/monitorias/disponiveis`, {
            statusCode: 200,
            body: [],
        }).as('listarDisponiveis');

        cy.intercept('PATCH', `${API_URL}/monitorias/31/cancelar`, {
            statusCode: 200,
            body: { id: 31, status: 'Cancelada' },
        }).as('cancelar');

        visitarCentral(tokenMonitor, window => {
            cy.stub(window, 'prompt').returns('  Conflito de horário  ');
            cy.stub(window, 'confirm').returns(true);
        });

        cy.wait('@minhasMonitorias');
        cy.wait('@listarDisponiveis');

        cy.contains('#listaMinhasMonitorias button', 'Cancelar').click();

        cy.wait('@cancelar').its('request.body').should('deep.equal', {
            justificativa: 'Conflito de horário',
        });

        cy.wait('@minhasMonitorias');
        cy.contains('#estadoMinhasMonitorias', 'Monitoria cancelada.')
            .should('be.visible');
        cy.contains('#listaMinhasMonitorias', 'Cancelada').should('be.visible');
    });
});