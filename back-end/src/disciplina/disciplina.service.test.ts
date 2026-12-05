import type { PrismaService } from '../prisma/prisma.service';
import type { CriarDisciplinaDto } from './dtos/criar-disciplina.dto';
import { NotFoundException } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { DisciplinaService } from './disciplina.service';

describe('DisciplinaService', () => {
    const prisma = {
        disciplinas: {
            create: jest.fn(),
            findMany: jest.fn(),
            update: jest.fn(),
        },
    };

    const service = new DisciplinaService(
        prisma as unknown as PrismaService,
    );

    beforeEach(() => {
        jest.resetAllMocks();
    });

    it('cria uma disciplina com nome e código', async () => {
        const dados: CriarDisciplinaDto = {
            nome: 'Cálculo I',
            codigo: 'MAT101',
        };
        prisma.disciplinas.create.mockResolvedValue({
            id: 1,
            ...dados,
            ativo: true,
        });

        await expect(service.criar(dados)).resolves.toMatchObject({
            id: 1,
            nome: 'Cálculo I',
            codigo: 'MAT101',
        });

        const chamada = prisma.disciplinas.create.mock.calls[0][0];

        expect(chamada.data).toMatchObject(dados);
        expect(chamada.data.criado_em).toBeInstanceOf(Date);
        expect(chamada.data.atualizado_em).toBe(chamada.data.criado_em);
        expect(chamada.select).toMatchObject({
            id: true,
            nome: true,
            codigo: true,
            ativo: true,
        });
    });

    it('lista somente disciplinas ativas em ordem de ID', async () => {
        const disciplinas = [
            { id: 1, nome: 'Cálculo I', codigo: 'MAT101' },
            { id: 3, nome: 'Física I', codigo: 'FIS101' },
        ];
        prisma.disciplinas.findMany.mockResolvedValue(disciplinas);

        await expect(service.listar()).resolves.toEqual(disciplinas);

        expect(prisma.disciplinas.findMany).toHaveBeenCalledWith({
            where: { ativo: true },
            orderBy: { id: 'asc' },
            select: {
                id: true,
                nome: true,
                codigo: true,
            },
        });
    });

    it('lista todas as disciplinas com o estado ativo', async () => {
        const disciplinas = [
            { id: 1, nome: 'Cálculo I', ativo: true },
            { id: 2, nome: 'Física I', ativo: false },
        ];
        prisma.disciplinas.findMany.mockResolvedValue(disciplinas);

        await expect(service.listarTodas()).resolves.toEqual(disciplinas);

        expect(prisma.disciplinas.findMany).toHaveBeenCalledWith({
            orderBy: { id: 'asc' },
            select: { id: true, nome: true, ativo: true },
        });
    });

    it('desativa uma disciplina sem removê-la do banco', async () => {
        prisma.disciplinas.update.mockResolvedValue({
            id: 1,
            nome: 'Cálculo I',
            ativo: false,
        });

        await expect(service.desativar(1)).resolves.toMatchObject({
            id: 1,
            ativo: false,
        });

        expect(prisma.disciplinas.update).toHaveBeenCalledWith(
            expect.objectContaining({
                where: { id: 1 },
                data: expect.objectContaining({ ativo: false }),
                select: expect.objectContaining({
                    id: true,
                    nome: true,
                    ativo: true,
                }),
            }),
        );
    });

    it('retorna NotFoundException ao desativar disciplina inexistente', async () => {
        prisma.disciplinas.update.mockRejectedValue(
            new Prisma.PrismaClientKnownRequestError('Record not found', {
                code: 'P2025',
                clientVersion: 'test',
            }),
        );

        await expect(service.desativar(404))
            .rejects.toBeInstanceOf(NotFoundException);
    });
});