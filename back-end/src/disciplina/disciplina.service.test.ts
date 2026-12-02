import type { PrismaService } from '../prisma/prisma.service';
import type { CriarDisciplinaDto } from './dtos/criar-disciplina.dto';
import { DisciplinaService } from './disciplina.service';

describe('DisciplinaService', () => {
    const prisma = {
        disciplinas: {
            create: jest.fn(),
            findMany: jest.fn(),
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
});