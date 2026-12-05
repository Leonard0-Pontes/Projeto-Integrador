# Lista de Tarefas — Gerenciador de Monitoria (Projeto Integrador IFRN)

## Front-end

### Responsividade
- [ ] Layout mobile-first (essencial para alunos acessando via celular)
- [ ] Tabelas de monitorias com scroll horizontal controlado em telas pequenas
- [ ] Área de toque mínima de 44x44px para botões (ex: botão "Aceitar monitoria")

---

## Back-end

### Regras de Negócio
- [x] Um mesmo usuário pode ser **Aluno** e **Monitor** simultaneamente
- [ ] Um monitor não pode aceitar duas solicitações para o mesmo dia/horário
- [ ] Um aluno não pode ter duas monitorias agendadas para o mesmo horário
- [x] Fluxo de status da solicitação: `PENDENTE` -> `ACEITA` -> `AGENDADA` -> `CONCLUÍDA` ou `CANCELADA`
- [ ] Apenas o monitor pode aceitar a solicitação (todos podem ser monitores - nao faz mais sentido) {Monitor nao pode atender a propria solicitaçao}
- [ ] O sistema deve registrar o histórico de alteração de status
- [ ] Administrador pode remover usuários e disciplinas (soft delete)
- [ ] Não permitir agendamento para datas passadas
- [ ] Cache em pelo menos 1 endpoint (luciano)

### Validação de Dados
- [ ] Validar campos obrigatórios na solicitação de monitoria (disciplina, assunto, data, horário)
- [ ] Retornar mensagens de erro padronizadas via API

### Autenticação e Autorização
- [ ] Middleware para garantir que apenas o aluno dono da solicitação possa cancelá-la

### API REST / Endpoints
- [ ] `POST /auth/login` e `/auth/register`
- [ ] `GET /users/{id}` e `PUT /users/{id}`
- [x] `GET /disciplinas` e `POST /disciplinas` (Admin)
- [x] `POST /solicitacoes` (Aluno)
- [x] `GET /solicitacoes` (Monitor visualiza pendentes)
- [ ] `PUT /solicitacoes/{id}/aceitar` (Monitor)
- [ ] `PUT /solicitacoes/{id}/agendar`
- [ ] `PUT /solicitacoes/{id}/cancelar`
- [ ] Documentar API com Swagger/OpenAPI

---

## Documentação (Padrão IFRN)

- [x] **README.md** no GitHub com instruções de instalação (Docker e ambiente local)
- [x] **Relatório Técnico (ABNT NBR 10719)**:
  - [x] Redigir Resumo (150 a 500 palavras)
  - [x] Redigir Introdução (Problema, Objetivo Geral e Específicos)
  - [x] Detalhar Materiais e Métodos (Tecnologias justificadas, Técnicas de elicitação, Cronograma)
  - [x] Documentar Desenvolvimento (Casos de uso detalhados, DER, Arquitetura em camadas)
  - [ ] Escrever Resultados (O que foi entregue, testes aprovados/reprovados)
  - [x] Escrever Conclusões e Trabalhos Futuros
  - [x] Formatar Referências
- [ ] Documentação da API (Swagger)
- [ ] Manual do usuário (Aluno/Monitor/Admin)

---
