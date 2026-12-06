const API_URL = window.APP_CONFIG.API_URL;

const formulario = document.querySelector('#loginForm');

if (formulario) {
    const botaoEnviar = formulario.querySelector('#loginSubmit');
    const textoBotao = botaoEnviar.querySelector('[data-submit-label]');
    const indicadorCarregamento = botaoEnviar.querySelector('.spinner-border');

    formulario.addEventListener('submit', async (event) => {
        event.preventDefault();

        const email = document.getElementById('email').value;
        const senha = document.getElementById('senha').value;

        botaoEnviar.disabled = true;
        botaoEnviar.setAttribute('aria-busy', 'true');
        textoBotao.textContent = 'Entrando...';
        indicadorCarregamento.classList.remove('d-none');

        try {
            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, senha }),
            });

            if (!response.ok) {
                throw new Error('E-mail ou senha inválidos.');
            }

            const data = await response.json();
            console.log('Os dados foram recebidos da API.'); // 

            sessionStorage.setItem('token', data.accessToken);

            window.location.href = 'index.html';
        } catch (error) {
            console.error('Erro capturado no catch:', error);
            alert(error instanceof Error ? error.message : 'Não foi possível realizar o login.');
        } finally {
            botaoEnviar.disabled = false;
            botaoEnviar.removeAttribute('aria-busy');
            textoBotao.textContent = 'Entrar';
            indicadorCarregamento.classList.add('d-none');
        }
    });
}
