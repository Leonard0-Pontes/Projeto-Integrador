import type { PrismaService } from '../prisma/prisma.service';
import { DashboardService } from './dashboard.service';

describe('DashboardService', () => {
  const prisma = {
    solicitacoes: {
      count: jest.fn(),
      findMany: jest.fn(),
    },
    monitoria: {
      count: jest.fn(),
      findMany: jest.fn(),
    },
    usuario: {
      count: jest.fn(),
    },
  };

  const service = new DashboardService(prisma as unknown as PrismaService);

  const solicitacoesRecentes = [
    {
      id: 1,
      assunto: 'Dúvida de cálculo',
      status: 'Pendente',
      criado_em: new Date('2026-12-01T12:00:00.000Z'),
      aluno: { nome: 'Ana' },
      disciplina: { nome: 'Cálculo' },
    },
  ];

  beforeEach(() => {
    jest.resetAllMocks();

    prisma.solicitacoes.count.mockResolvedValue(4);
    prisma.monitoria.count.mockResolvedValue(3);
    prisma.usuario.count.mockResolvedValue(2);
    prisma.monitoria.findMany.mockResolvedValue([]);
    prisma.solicitacoes.findMany.mockResolvedValue(solicitacoesRecentes);
  });

  it('retorna as contagens e preenche dez dias sem atendimentos com zero', async () => {
    const resultado = await service.getIndicadores();

    expect(resultado.solicitacoesPendentes).toBe(4);
    expect(resultado.monitoriasHoje).toBe(3);
    expect(resultado.monitoresAtivos).toBe(2);

    expect(resultado.atendimentosPorDia).toHaveLength(10);
    expect(resultado.atendimentosPorDia.every(dia => dia.total === 0)).toBe(true);
  });

  it('agrupa atendimentos por dia e ignora datas fora do período', async () => {
    prisma.monitoria.findMany.mockImplementation(async consulta => [
      { data: consulta.where.data.gte },
      { data: consulta.where.data.gte },
      { data: consulta.where.data.lt },
    ]);

    const resultado = await service.getIndicadores();
    const consulta = prisma.monitoria.findMany.mock.calls[0][0];
    const primeiroDia = consulta.where.data.gte.toISOString().slice(0, 10);

    expect(resultado.atendimentosPorDia).toContainEqual({
      data: primeiroDia,
      total: 2,
    });

    const totalNoPeriodo = resultado.atendimentosPorDia.reduce(
      (total, dia) => total + dia.total,
      0,
    );
    expect(totalNoPeriodo).toBe(2);

    expect(
      consulta.where.data.lt.getTime() - consulta.where.data.gte.getTime(),
    ).toBe(10 * 24 * 60 * 60 * 1000);
  });

  it('busca e retorna as solicitações recentes com os dados relacionados', async () => {
    const resultado = await service.getIndicadores();

    expect(prisma.solicitacoes.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        take: 5,
        orderBy: { criado_em: 'desc' },
      }),
    );

    expect(resultado.ultimasSolicitacoes).toEqual([
      expect.objectContaining({
        id: 1,
        assunto: 'Dúvida de cálculo',
        aluno: { nome: 'Ana' },
        disciplina: { nome: 'Cálculo' },
      }),
    ]);
  });
});