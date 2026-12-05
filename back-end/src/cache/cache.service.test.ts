import { CacheService } from './cache.service';

describe('CacheService', () => {
  let cache: CacheService;

  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-12-05T12:00:00.000Z'));
    cache = new CacheService();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('retorna o valor armazenado sem executar novamente a consulta', async () => {
    const buscar = jest.fn().mockResolvedValue([{ id: 1 }]);

    await expect(cache.obterOuCriar('solicitacoes:listar:Aluno:1', buscar)).resolves.toEqual([
      { id: 1 },
    ]);
    await cache.obterOuCriar('solicitacoes:listar:Aluno:1', buscar);

    expect(buscar).toHaveBeenCalledTimes(1);
  });

  it('consulta novamente depois que o TTL expira', async () => {
    const buscar = jest
      .fn()
      .mockResolvedValueOnce([{ id: 1 }])
      .mockResolvedValueOnce([{ id: 2 }]);

    await cache.obterOuCriar('monitorias:listar:Monitor:1', buscar, 1_000);
    jest.advanceTimersByTime(1_001);

    await expect(
      cache.obterOuCriar('monitorias:listar:Monitor:1', buscar, 1_000),
    ).resolves.toEqual([{ id: 2 }]);

    expect(buscar).toHaveBeenCalledTimes(2);
  });

  it('invalida as entradas de um domínio pelo prefixo', async () => {
    const buscarSolicitacao = jest.fn().mockResolvedValue([{ id: 1 }]);
    const buscarMonitoria = jest.fn().mockResolvedValue([{ id: 2 }]);

    await cache.obterOuCriar('solicitacoes:listar:Aluno:1', buscarSolicitacao);
    await cache.obterOuCriar('monitorias:listar:Aluno:1', buscarMonitoria);
    cache.invalidarPorPrefixo('solicitacoes:');
    await cache.obterOuCriar('solicitacoes:listar:Aluno:1', buscarSolicitacao);
    await cache.obterOuCriar('monitorias:listar:Aluno:1', buscarMonitoria);

    expect(buscarSolicitacao).toHaveBeenCalledTimes(2);
    expect(buscarMonitoria).toHaveBeenCalledTimes(1);
  });

  it('não armazena resultados de consultas iniciadas antes da invalidação', async () => {
    let finalizarConsulta: (valor: string[]) => void = () => undefined;
    const buscar = jest.fn(
      () =>
        new Promise<string[]>((resolve) => {
          finalizarConsulta = resolve;
        }),
    );

    const consultaEmAndamento = cache.obterOuCriar(
      'monitorias:listar:Aluno:1',
      buscar,
    );
    cache.invalidarPorPrefixo('monitorias:');
    finalizarConsulta(['resultado antigo']);
    await consultaEmAndamento;

    const consultaAtualizada = jest.fn().mockResolvedValue(['resultado novo']);
    await expect(
      cache.obterOuCriar('monitorias:listar:Aluno:1', consultaAtualizada),
    ).resolves.toEqual(['resultado novo']);
    expect(consultaAtualizada).toHaveBeenCalledTimes(1);
  });
});
