const API_URL = 'http://localhost:3000';
const tokenAluno = 'header.eyJzdWIiOjEsImZ1bmNhbyI6IkFsdW5vIn0.signature';

const disciplinas = [
    { id: 3, nome: 'Cálculo I' },
];

function dataSaoPauloComDeslocamento(dias) {
    const hoje = new Intl.DateTimeFormat('sv-SE', {
        timeZone: 'America/Sao_Paulo',
    }).format(new Date());
    const data = new Date(`${hoje}T00:00:00.000Z`);
    data.setUTCDate(data.getUTCDate() + dias);
    return data.toISOString().slice(0, 10);
}

function visitarSolicitacoes(respostaSolicitacoes = []) {
    cy.intercept('GET', `${API_URL}/disciplina`, {
        statusCode: 200,
        body: disciplinas,
    }).as('disciplinas');

    cy.intercept('GET', `${API_URL}/solicitacoes`, {
        statusCode: 200,
        body: respostaSolicitacoes,
    }).as('solicitacoes');

    cy.visit('/solicitacao.html', {
        onBeforeLoad(window) {
            window.sessionStorage.setItem('token', tokenAluno);
        },
    });

    cy.wait('@disciplinas');
    cy.wait('@solicitacoes');
}

function preencherSolicitacao(dataPreferida = dataSaoPauloComDeslocamento(1)) {
    cy.get('#assunto').type('  Dúvida sobre funções  ');
    cy.get('#data').type(dataPreferida);
    cy.get('#disciplinaId').select('3');
    cy.get('#horario').type('14:30');
    cy.get('#modalidade').select('Online');
    cy.get('#descricao').type('  Preciso revisar o conteúdo.  ');
}

describe('Criação de solicitações', () => {
    it('carrega disciplinas e envia os dados normalizados da solicitação', () => {
        let chamadasLista = 0;
        const dataPreferida = dataSaoPauloComDeslocamento(1);

        cy.intercept('GET', `${API_URL}/disciplina`, {
            statusCode: 200,
            body: disciplinas,
        }).as('disciplinas');

        cy.intercept('GET', `${API_URL}/solicitacoes`, request => {
            chamadasLista += 1;

            request.reply({
                statusCode: 200,
                body: chamadasLista === 1
                    ? []
                    : [{
                        id: 31,
                        assunto: 'Dúvida sobre funções',
                        status: 'Pendente',
                        preferencia_data: `${dataPreferida}T00:00:00.000Z`,
                        preferencia_horario: '2026-01-01T14:30:00.000Z',
                    }],
            });
        }).as('listaSolicitacoes');

        cy.intercept('POST', `${API_URL}/solicitacoes`, {
            statusCode: 201,
            body: { id: 31 },
        }).as('criarSolicitacao');

        cy.visit('/solicitacao.html', {
            onBeforeLoad(window) {
                window.sessionStorage.setItem('token', tokenAluno);
            },
        });

        cy.wait('@disciplinas');
        cy.wait('@listaSolicitacoes');

        cy.get('#disciplinaId').find('option').should('have.length', 2);
        preencherSolicitacao(dataPreferida);
        cy.get('#criarSolicita').submit();

        cy.wait('@criarSolicitacao').then(({ request }) => {
            expect(request.headers.authorization).to.equal(`Bearer ${tokenAluno}`);
            expect(request.body).to.deep.equal({
                disciplina_id: 3,
                assunto: 'Dúvida sobre funções',
                data_preferida: dataPreferida,
                horario_preferido: '14:30',
                modalidade_preferida: 'Online',
                descricao: 'Preciso revisar o conteúdo.',
            });
        });

        cy.wait('@listaSolicitacoes');
        cy.get('#assunto').should('have.value', '');
        cy.get('#descricao').should('have.value', '');
        cy.get('#listaSolicita').should('contain.text', 'Dúvida sobre funções');
    });

    it('exibe o erro da API e mantém os dados preenchidos', () => {
        cy.intercept('POST', `${API_URL}/solicitacoes`, {
            statusCode: 400,
            body: {
                message: ['Disciplina inválida.', 'Revise a seleção.'],
            },
        }).as('criarSolicitacao');

        cy.on('window:alert', mensagem => {
            expect(mensagem).to.equal('Disciplina inválida.\nRevise a seleção.');
        });

        visitarSolicitacoes();
        preencherSolicitacao();
        cy.get('#criarSolicita').submit();

        cy.wait('@criarSolicitacao');
        cy.get('#assunto').should('have.value', '  Dúvida sobre funções  ');
    });

    it('impede o envio da solicitação para uma data passada', () => {
        const hoje = dataSaoPauloComDeslocamento(0);
        const dataPassada = dataSaoPauloComDeslocamento(-1);
        cy.intercept('POST', `${API_URL}/solicitacoes`).as('criarSolicitacao');

        visitarSolicitacoes();
        preencherSolicitacao(dataPassada);

        cy.get('#data').should('have.attr', 'min', hoje);
        cy.get('#data').then(campo => {
            expect(campo[0].validity.rangeUnderflow).to.equal(true);
        });
        cy.get('#criarSolicita button[type="submit"]').click();
        cy.get('@criarSolicitacao.all').should('have.length', 0);
        cy.get('#criarSolicita').then(formulario => {
            expect(formulario[0].checkValidity()).to.equal(false);
        });
    });

    it('não envia o formulário quando os campos obrigatórios estão vazios', () => {
        cy.intercept('POST', `${API_URL}/solicitacoes`).as('criarSolicitacao');

        visitarSolicitacoes();
        cy.get('#criarSolicita button[type="submit"]').click();

        cy.get('@criarSolicitacao.all').should('have.length', 0);
        cy.get('#criarSolicita').then(formulario => {
            expect(formulario[0].checkValidity()).to.equal(false);
        });
    });
});