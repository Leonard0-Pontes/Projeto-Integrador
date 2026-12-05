import { BadRequestException, NotFoundException } from '@nestjs/common';
import { funcaoUsuario, modalidadePref } from 'src/generated/prisma/enums';
import { PrismaService } from '../prisma/prisma.service';
import { CriarSolicitacaoDto } from './dtos/criar-solicitacao.dto';
import { SolicitacaoService } from './solicitacao.service';
import { CacheService } from '../cache/cache.service';

describe('SolicitacaoService', () => {
  const prisma = {
    disciplinas: {
      findFirst: jest.fn(),
    },
    solicitacoes: {
      create: jest.fn(),
      findMany: jest.fn(),
      findFirst: jest.fn(),
    },
  };

  const cache = new CacheService();
  const service = new SolicitacaoService(
    prisma as unknown as PrismaService,
    cache,
  );

  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-12-02T15:00:00.000Z'));
    jest.clearAllMocks();
    cache.limpar();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('rejeita data passada sem consultar disciplina ou criar solicitação', async () => {
    await expect(
      service.criar(
        {
          disciplina_id: 3,
          assunto: 'Álgebra',
          data_preferida: '2026-12-01',
          horario_preferido: '14:30',
          modalidade_preferida: modalidadePref.Online,
        },
        8,
      ),
    ).rejects.toBeInstanceOf(BadRequestException);

    expect(prisma.disciplinas.findFirst).not.toHaveBeenCalled();
    expect(prisma.solicitacoes.create).not.toHaveBeenCalled();
  });

  it('não cria solicitação para disciplina ausente ou inativa', async () => {
    prisma.disciplinas.findFirst.mockResolvedValue(null);

    await expect(
      service.criar(
        {
          disciplina_id: 3,
          assunto: 'Álgebra',
          data_preferida: '2026-12-10',
          horario_preferido: '14:30',
          modalidade_preferida: modalidadePref.Online,
        },
        8,
      ),
    ).rejects.toBeInstanceOf(NotFoundException);

    expect(prisma.solicitacoes.create).not.toHaveBeenCalled();
  });

  it('cria solicitação vinculada ao aluno e à disciplina ativa', async () => {
    prisma.disciplinas.findFirst.mockResolvedValue({ id: 3 });
    prisma.solicitacoes.create.mockResolvedValue({ id: 21 });

    const dados: CriarSolicitacaoDto = {
      disciplina_id: 3,
      assunto: 'Álgebra',
      descricao: 'Dúvida sobre equações',
      data_preferida: '2026-12-10',
      horario_preferido: '14:30',
      modalidade_preferida: modalidadePref.Online,
    };

    await expect(service.criar(dados, 8)).resolves.toEqual({ id: 21 });

    expect(prisma.solicitacoes.create).toHaveBeenCalledWith({
      data: expect.objectContaining({
        aluno_id: 8,
        disciplina_id: 3,
        assunto: 'Álgebra',
        descricao: 'Dúvida sobre equações',
        preferencia_data: new Date('2026-12-10T00:00:00.000Z'),
        preferencia_horario: new Date('2026-01-01T14:30:00.000Z'),
        preferencia_modal: modalidadePref.Online,
        criado_em: expect.any(Date),
        atualizado_em: expect.any(Date),
      }),
    });
  });

  it('filtra a listagem de alunos pelo próprio ID', async () => {
    prisma.solicitacoes.findMany.mockResolvedValue([]);

    await service.listar(8, funcaoUsuario.Aluno);

    expect(prisma.solicitacoes.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { aluno_id: 8 } }),
    );
  });

  it('permite que monitores listem solicitações sem filtro por aluno', async () => {
    prisma.solicitacoes.findMany.mockResolvedValue([]);

    await service.listar(8, funcaoUsuario.Monitor);

    expect(prisma.solicitacoes.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: {} }),
    );
  });


  it('reutiliza a listagem armazenada no cache', async () => {
    const resultado = [{ id: 21 }];
    prisma.solicitacoes.findMany.mockResolvedValue(resultado);

    const primeiraConsulta = await service.listar(8, funcaoUsuario.Aluno);
    const segundaConsulta = await service.listar(8, funcaoUsuario.Aluno);

    expect(primeiraConsulta).toEqual(resultado);
    expect(segundaConsulta).toEqual(resultado);
    expect(prisma.solicitacoes.findMany).toHaveBeenCalledTimes(1);
  });

  it('invalida a listagem depois de criar uma solicitação', async () => {
    prisma.solicitacoes.findMany
      .mockResolvedValueOnce([{ id: 20 }])
      .mockResolvedValueOnce([{ id: 20 }, { id: 21 }]);
    prisma.disciplinas.findFirst.mockResolvedValue({ id: 3 });
    prisma.solicitacoes.create.mockResolvedValue({ id: 21 });

    await service.listar(8, funcaoUsuario.Aluno);
    await service.criar(
      {
        disciplina_id: 3,
        assunto: 'Álgebra',
        data_preferida: '2026-12-10',
        horario_preferido: '14:30',
        modalidade_preferida: modalidadePref.Online,
      },
      8,
    );
    const resultadoAtualizado = await service.listar(8, funcaoUsuario.Aluno);

    expect(resultadoAtualizado).toEqual([{ id: 20 }, { id: 21 }]);
    expect(prisma.solicitacoes.findMany).toHaveBeenCalledTimes(2);
  });

  it('não retorna solicitação de outro aluno', async () => {
    prisma.solicitacoes.findFirst.mockResolvedValue(null);

    await expect(
      service.buscarPorId(21, 8, funcaoUsuario.Aluno),
    ).rejects.toBeInstanceOf(NotFoundException);

    expect(prisma.solicitacoes.findFirst).toHaveBeenCalledWith(
      expect.objectContaining({ where: { id: 21, aluno_id: 8 } }),
    );
  });
});