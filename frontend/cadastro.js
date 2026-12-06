const API_URL = window.APP_CONFIG.API_URL;

const formulario = document.querySelector('#cadastroForm');

if (formulario) {
    const botaoEnviar = formulario.querySelector('#cadastroSubmit');
    const textoBotao = botaoEnviar.querySelector('[data-submit-label]');
    const indicadorCarregamento = botaoEnviar.querySelector('.spinner-border');

    formulario.addEventListener('submit', async (event) => {
        event.preventDefault();

        if (!formulario.reportValidity()) return;

        const senha = document.getElementById('senha').value;
        const confirmacao = document.getElementById('confSenha').value;

        if (senha !== confirmacao) {
            alert('As senhas não coincidem.');
            return;
        }

        const dados = {
            nome: document.getElementById('nomeFull').value.trim(),
            email: document.getElementById('email').value.trim(),
            senha,
            funcao: document.getElementById('funcao').value,
            curso: document.getElementById('curso').value.trim(),
            periodo: document.getElementById('periodo').value,
        };

        botaoEnviar.disabled = true;
        botaoEnviar.setAttribute('aria-busy', 'true');
        textoBotao.textContent = 'Cadastrando...';
        indicadorCarregamento.classList.remove('d-none');

        try {
            const response = await fetch(`${API_URL}/usuario`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dados),
            });

            const resultado = await response.json();

            if (!response.ok) {
                const mensagem = Array.isArray(resultado.message)
                    ? resultado.message.join('\n')
                    : resultado.message;
                throw new Error(mensagem || 'Não foi possível criar a conta.');
            }

            alert('Cadastro realizado. Faça login para continuar.');
            window.location.href = './login.html';
        } catch (error) {
            console.error('Erro ao cadastrar usuário:', error);
            alert(error instanceof Error ? error.message : 'Não foi possível criar a conta.');
        } finally {
            botaoEnviar.disabled = false;
            botaoEnviar.removeAttribute('aria-busy');
            textoBotao.textContent = 'Cadastrar';
            indicadorCarregamento.classList.add('d-none');
        }
    });
}
