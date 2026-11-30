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
    carregarDashboard();
    setInterval(carregarDashboard, 60_000);
});