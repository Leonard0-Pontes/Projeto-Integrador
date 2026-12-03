/**
 * dashboard.js
 * Consome GET /dashboard/indicadores e preenche cards, gráfico e lista.
 * Requer:
 *  - window.APP_CONFIG.API_URL definido em config.js
 *  - token JWT em sessionStorage (chave "token")
 */

document.addEventListener('DOMContentLoaded', () => {
    const token = sessionStorage.getItem('token');
    if (!token) {
        window.location.href = 'login.html';
        return;
    }

    const API_URL = (window.APP_CONFIG && window.APP_CONFIG.API_URL) || 'http://localhost:3000';

    const elPendentes = document.getElementById('total-pendentes');
    const elMonitoriasHoje = document.getElementById('total-monitorias-hoje');
    const elMonitoresAtivos = document.getElementById('total-monitores-ativos');
    const elGrafico = document.getElementById('grafico-atendimentos');
    const elLista = document.getElementById('ultimas-solicitacoes');
    const elRodape = document.getElementById('rodape-atualizacao');
    const listaUsuariosAdmin = document.getElementById('lista-usuarios-admin');
    const listaDisciplinasAdmin = document.getElementById('lista-disciplinas-admin');
    const mensagemUsuariosAdmin = document.getElementById('mensagemUsuariosAdmin');
    const mensagemDisciplinasAdmin = document.getElementById('mensagemDisciplinasAdmin');

    function lerIdUsuarioAtual() {
        try {
            const parte = token.split('.')[1];
            if (!parte) return null;

            const base64 = parte
                .replace(/-/g, '+')
                .replace(/_/g, '/')
                .padEnd(Math.ceil(parte.length / 4) * 4, '=');
            const bytes = Uint8Array.from(atob(base64), caractere =>
                caractere.charCodeAt(0),
            );
            const payload = JSON.parse(new TextDecoder().decode(bytes));
            return Number.isSafeInteger(payload.sub) ? payload.sub : null;
        } catch (error) {
            console.error('[dashboard] não foi possível ler o usuário da sessão:', error);
            return null;
        }
    }

    const usuarioAtualId = lerIdUsuarioAtual();

    const formatarData = (iso) => {
        if (!iso) return '—';
        try {
            return new Date(iso).toLocaleDateString('pt-BR');
        } catch {
            return '—';
        }
    };

    const formatarDataCurta = (isoDia) => {
        const [ano, mes, dia] = isoDia.split('-');
        return `${dia}/${mes}`;
    };

    const badgeStatus = (status) => {
        const mapa = {
            Pendente: 'warning',
            Aceita: 'success',
            Marcada: 'info',
            Concluida: 'primary',
            Cancelada: 'danger',
        };
        const cor = mapa[status] || 'secondary';
        return `<span class="badge bg-${cor}">${status}</span>`;
    };

    function renderizarCards(dados) {
        elPendentes.textContent = dados.solicitacoesPendentes ?? 0;
        elMonitoriasHoje.textContent = dados.monitoriasHoje ?? 0;
        elMonitoresAtivos.textContent = dados.monitoresAtivos ?? 0;
    }

    function renderizarGrafico(atendimentosPorDia) {
        if (!Array.isArray(atendimentosPorDia) || atendimentosPorDia.length === 0) {
            elGrafico.innerHTML =
                '<p class="text-body-secondary small w-100 text-center my-auto">Sem dados para exibir.</p>';
            return;
        }

        const maxTotal = Math.max(...atendimentosPorDia.map((d) => d.total), 1);

        elGrafico.innerHTML = atendimentosPorDia
            .map((item) => {
                const altura = item.total === 0 ? 2 : Math.max(6, (item.total / maxTotal) * 100);
                const labelDia = formatarDataCurta(item.data);
                return `
          <div class="d-flex flex-column align-items-center flex-fill h-100 justify-content-end">
            <span
              class="bg-secondary w-100 rounded-top"
              style="height: ${altura}%;"
              title="${labelDia}: ${item.total} atendimento(s)">
            </span>
            <small class="text-body-secondary mt-1" style="font-size: .7rem;">${labelDia}</small>
          </div>
        `;
            })
            .join('');

        const total = atendimentosPorDia.reduce((s, d) => s + d.total, 0);
        elGrafico.setAttribute(
            'aria-label',
            `Gráfico de barras dos últimos 10 dias. Total no período: ${total} atendimento(s).`,
        );
    }

    function renderizarUltimasSolicitacoes(lista) {
        if (!Array.isArray(lista) || lista.length === 0) {
            elLista.innerHTML = '<p class="text-body-secondary small mb-0">Nenhuma solicitação recente.</p>';
            return;
        }

        elLista.innerHTML = lista
            .map(
                (s) => `
          <div class="solicitacao-item border-bottom py-2">
            <p class="mb-1 fw-semibold text-truncate" title="${escapeHtml(s.assunto)}">
              ${escapeHtml(s.assunto)}
            </p>
            <small class="text-body-secondary d-block">
              ${escapeHtml(s.aluno?.nome ?? '—')} • ${escapeHtml(s.disciplina?.nome ?? '—')}
            </small>
            <small class="text-body-secondary d-flex justify-content-between align-items-center mt-1">
              <span>${badgeStatus(s.status)}</span>
              <span>${formatarData(s.criado_em)}</span>
            </small>
          </div>
        `,
            )
            .join('');
    }

    function escapeHtml(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    async function requisicaoAdmin(endpoint, opcoes = {}) {
        const resposta = await fetch(`${API_URL}${endpoint}`, {
            ...opcoes,
            headers: {
                ...opcoes.headers,
                Authorization: `Bearer ${token}`,
            },
        });

        if (resposta.status === 401) {
            sessionStorage.removeItem('token');
            window.location.href = 'login.html';
            throw new Error('Sessão expirada. Faça login novamente.');
        }

        if (!resposta.ok) {
            let mensagem = `A solicitação falhou (HTTP ${resposta.status}).`;
            try {
                const corpo = await resposta.json();
                if (typeof corpo.message === 'string') {
                    mensagem = corpo.message;
                }
            } catch {
                // Mantém a mensagem com o status HTTP quando a resposta não contém JSON.
            }
            throw new Error(mensagem);
        }

        return resposta.json();
    }

    function renderizarUsuariosAdmin(usuarios) {
        if (usuarios.length === 0) {
            listaUsuariosAdmin.innerHTML =
                '<tr><td colspan="4" class="text-body-secondary">Nenhum usuário cadastrado.</td></tr>';
            return;
        }

        listaUsuariosAdmin.innerHTML = usuarios.map((usuario) => {
            const ativo = usuario.ativo === true;
            const id = Number(usuario.id);
            let acao = '<span class="text-body-secondary">—</span>';

            if (ativo && id === usuarioAtualId) {
                acao = '<span class="text-body-secondary">Sessão atual</span>';
            } else if (ativo) {
                acao = `
                    <button type="button" class="btn btn-sm btn-outline-danger"
                        data-usuario-id="${escapeHtml(id)}">Excluir</button>
                `;
            }

            return `
                <tr>
                    <td>${escapeHtml(usuario.nome)}</td>
                    <td>${escapeHtml(usuario.funcao)}</td>
                    <td>
                        <span class="badge ${ativo ? 'text-bg-success' : 'text-bg-secondary'}">
                            ${ativo ? 'Ativo' : 'Inativo'}
                        </span>
                    </td>
                    <td>${acao}</td>
                </tr>
            `;
        }).join('');
    }

    function renderizarDisciplinasAdmin(disciplinas) {
        if (disciplinas.length === 0) {
            listaDisciplinasAdmin.innerHTML =
                '<tr><td colspan="3" class="text-body-secondary">Nenhuma disciplina cadastrada.</td></tr>';
            return;
        }

        listaDisciplinasAdmin.innerHTML = disciplinas.map((disciplina) => {
            const ativo = disciplina.ativo === true;
            const acao = ativo
                ? `<button type="button" class="btn btn-sm btn-outline-danger"
                    data-disciplina-id="${escapeHtml(disciplina.id)}">Excluir</button>`
                : '<span class="text-body-secondary">—</span>';

            return `
                <tr>
                    <td>${escapeHtml(disciplina.nome)}</td>
                    <td>
                        <span class="badge ${ativo ? 'text-bg-success' : 'text-bg-secondary'}">
                            ${ativo ? 'Ativo' : 'Inativo'}
                        </span>
                    </td>
                    <td>${acao}</td>
                </tr>
            `;
        }).join('');
    }

    async function carregarUsuariosAdmin() {
        try {
            const usuarios = await requisicaoAdmin('/usuario');
            if (!Array.isArray(usuarios)) {
                throw new Error('A API retornou uma lista de usuários inválida.');
            }
            mensagemUsuariosAdmin.textContent = '';
            renderizarUsuariosAdmin(usuarios);
        } catch (erro) {
            console.error('[dashboard] falha ao carregar usuários:', erro);
            mensagemUsuariosAdmin.textContent =
                erro instanceof Error ? erro.message : 'Não foi possível carregar os usuários.';
            listaUsuariosAdmin.innerHTML =
                '<tr><td colspan="4" class="text-danger">Falha ao carregar usuários.</td></tr>';
        }
    }

    async function carregarDisciplinasAdmin() {
        try {
            const disciplinas = await requisicaoAdmin('/disciplina/admin');
            if (!Array.isArray(disciplinas)) {
                throw new Error('A API retornou uma lista de disciplinas inválida.');
            }
            mensagemDisciplinasAdmin.textContent = '';
            renderizarDisciplinasAdmin(disciplinas);
        } catch (erro) {
            console.error('[dashboard] falha ao carregar disciplinas:', erro);
            mensagemDisciplinasAdmin.textContent =
                erro instanceof Error ? erro.message : 'Não foi possível carregar as disciplinas.';
            listaDisciplinasAdmin.innerHTML =
                '<tr><td colspan="3" class="text-danger">Falha ao carregar disciplinas.</td></tr>';
        }
    }

    listaUsuariosAdmin.addEventListener('click', async (evento) => {
        if (!(evento.target instanceof Element)) return;
        const botao = evento.target.closest('button[data-usuario-id]');
        if (!(botao instanceof HTMLButtonElement)) return;

        const id = Number(botao.dataset.usuarioId);
        if (!Number.isSafeInteger(id) || id <= 0) {
            mensagemUsuariosAdmin.textContent = 'Identificador de usuário inválido.';
            return;
        }
        if (!window.confirm('Deseja realmente excluir este usuário?')) return;

        botao.disabled = true;
        try {
            await requisicaoAdmin(`/usuario/${id}`, { method: 'PATCH' });
            await carregarUsuariosAdmin();
        } catch (erro) {
            mensagemUsuariosAdmin.textContent =
                erro instanceof Error ? erro.message : 'Não foi possível excluir o usuário.';
            botao.disabled = false;
        }
    });

    listaDisciplinasAdmin.addEventListener('click', async (evento) => {
        if (!(evento.target instanceof Element)) return;
        const botao = evento.target.closest('button[data-disciplina-id]');
        if (!(botao instanceof HTMLButtonElement)) return;

        const id = Number(botao.dataset.disciplinaId);
        if (!Number.isSafeInteger(id) || id <= 0) {
            mensagemDisciplinasAdmin.textContent = 'Identificador de disciplina inválido.';
            return;
        }
        if (!window.confirm('Deseja realmente excluir esta disciplina?')) return;

        botao.disabled = true;
        try {
            await requisicaoAdmin(`/disciplina/${id}`, { method: 'PATCH' });
            await carregarDisciplinasAdmin();
        } catch (erro) {
            mensagemDisciplinasAdmin.textContent =
                erro instanceof Error ? erro.message : 'Não foi possível excluir a disciplina.';
            botao.disabled = false;
        }
    });

    async function carregarDashboard() {
        try {
            const resposta = await fetch(`${API_URL}/dashboard/indicadores`, {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            });

            if (resposta.status === 401) {
                sessionStorage.removeItem('token');
                window.location.href = 'login.html';
                return;
            }

            if (resposta.status === 403) {
                elRodape.textContent = 'Acesso restrito a administradores.';
                elPendentes.textContent = '—';
                elMonitoriasHoje.textContent = '—';
                elMonitoresAtivos.textContent = '—';
                elGrafico.innerHTML =
                    '<p class="text-body-secondary small w-100 text-center my-auto">Sem permissão para visualizar.</p>';
                elLista.innerHTML =
                    '<p class="text-body-secondary small mb-0">Sem permissão para visualizar.</p>';
                return;
            }

            if (!resposta.ok) {
                throw new Error(`HTTP ${resposta.status} – ${resposta.statusText}`);
            }

            const dados = await resposta.json();

            renderizarCards(dados);
            renderizarGrafico(dados.atendimentosPorDia);
            renderizarUltimasSolicitacoes(dados.ultimasSolicitacoes);

            const agora = new Date().toLocaleString('pt-BR');
            elRodape.textContent = `Atualizado em ${agora}`;
        } catch (erro) {
            console.error('[dashboard] falha ao carregar:', erro);

            elPendentes.textContent = '—';
            elMonitoriasHoje.textContent = '—';
            elMonitoresAtivos.textContent = '—';
            elGrafico.innerHTML =
                '<p class="text-danger small w-100 text-center my-auto">Erro ao carregar o gráfico.</p>';
            elLista.innerHTML =
                '<p class="text-danger small mb-0">Erro ao carregar as solicitações.</p>';
            elRodape.textContent = 'Falha ao carregar dados do dashboard.';
        }
    }
    carregarUsuariosAdmin();
    carregarDisciplinasAdmin();
    carregarDashboard();
    setInterval(carregarDashboard, 60_000);
});