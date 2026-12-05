jest.mock('bcrypt', () => ({
    hash: jest.fn(),
}));

import * as bcrypt from 'bcrypt';
import {
    ConflictException,
    NotFoundException,
    BadRequestException,
} from '@nestjs/common';
import {
    funcaoUsuario,
    periodos,
    Prisma,
} from 'src/generated/prisma/client';
import type { PrismaService } from 'src/prisma/prisma.service';
import type { CriarUsuarioDto } from './dtos/criar-usuario.dto';
import { UsuarioService } from './usuario.service';

describe('UsuarioService', () => {
    const prisma = {
        usuario: {
            findMany: jest.fn(),
            findUnique: jest.fn(),
            findFirst: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
        },
        disciplinas: {
            findFirst: jest.fn(),
        },
        usuario_Disciplina: {
            findMany: jest.fn(),
            upsert: jest.fn(),
            deleteMany: jest.fn(),
        },
    };

    const service = new UsuarioService(prisma as unknown as PrismaService);
    const hashMock = bcrypt.hash as jest.MockedFunction<
        (data: string, saltOrRounds: number) => Promise<string>
    >;

    const dadosUsuario: CriarUsuarioDto = {
        nome: 'Ana Silva',
        email: 'ana@example.com',
        senha: 'senha-segura',
        funcao: funcaoUsuario.Aluno,
        curso: 'Computação',
        periodo: periodos.Primeiro,
    };

    beforeEach(() => {
        jest.resetAllMocks();
    });

    it('cria usuário armazenando o hash da senha, não a senha original', async () => {
        hashMock.mockResolvedValue('hash-falso');

        prisma.usuario.create.mockResolvedValue({
            id: 1,
            nome: dadosUsuario.nome,
            email: dadosUsuario.email,
            funcao: dadosUsuario.funcao,
            curso: dadosUsuario.curso,
            periodo: dadosUsuario.periodo,
            is_admin: false,
            ativo: true,
        });

        await service.criarNovoUsuario(dadosUsuario);

        expect(hashMock).toHaveBeenCalledWith(dadosUsuario.senha, 10);
        expect(prisma.usuario.create).toHaveBeenCalledWith(
            expect.objectContaining({
                data: expect.objectContaining({
                    email: dadosUsuario.email,
                    senha_hash: 'hash-falso',
                }),
                select: expect.objectContaining({
                    email: true,
                    is_admin: true,
                }),
            }),
        );

        const dadosEnviados = prisma.usuario.create.mock.calls[0][0].data;
        expect(dadosEnviados).not.toHaveProperty('senha');
    });

    it('converte e-mail duplicado do Prisma em ConflictException', async () => {
        hashMock.mockResolvedValue('hash-falso');

        prisma.usuario.create.mockRejectedValue(
            new Prisma.PrismaClientKnownRequestError('Unique constraint failed', {
                code: 'P2002',
                clientVersion: 'test',
            }),
        );

        await expect(service.criarNovoUsuario(dadosUsuario))
            .rejects.toBeInstanceOf(ConflictException);
    });

    it('retorna NotFoundException se o perfil não existir', async () => {
        prisma.usuario.findUnique.mockResolvedValue(null);

        await expect(service.buscarMeuPerfil(42))
            .rejects.toBeInstanceOf(NotFoundException);
    });

    it('só localiza usuários ativos para autenticação', async () => {
        prisma.usuario.findFirst.mockResolvedValue(null);

        await expect(service.buscarUsuarioLogin('ana@example.com'))
            .resolves.toBeNull();

        expect(prisma.usuario.findFirst).toHaveBeenCalledWith({
            where: { email: 'ana@example.com', ativo: true },
        });
    });

    it('retorna as disciplinas associadas ao usuário', async () => {
        const disciplinas = [
            { id: 2, nome: 'Cálculo', codigo: 'MAT01' },
            { id: 5, nome: 'Física', codigo: 'FIS01' },
        ];

        prisma.usuario_Disciplina.findMany.mockResolvedValue(
            disciplinas.map(disciplina => ({ disciplina })),
        );

        await expect(service.listarDisciplinas(42, funcaoUsuario.Aluno))
            .resolves.toEqual(disciplinas);

        expect(prisma.usuario_Disciplina.findMany).toHaveBeenCalledWith(
            expect.objectContaining({
                where: {
                    usuario_id: 42,
                    funcao: funcaoUsuario.Aluno,
                    disciplina: { is: { ativo: true } },
                },
            }),
        );
    });

    it('não adiciona disciplina ausente ou inativa', async () => {
        prisma.disciplinas.findFirst.mockResolvedValue(null);

        await expect(
            service.adicionarDisciplina(42, funcaoUsuario.Aluno, 99),
        ).rejects.toBeInstanceOf(NotFoundException);

        expect(prisma.usuario_Disciplina.upsert).not.toHaveBeenCalled();
    });

    it('cria ou reativa o vínculo com uma disciplina ativa', async () => {
        prisma.disciplinas.findFirst.mockResolvedValue({ id: 9 });
        prisma.usuario_Disciplina.upsert.mockResolvedValue({
            disciplina: { id: 9, nome: 'Cálculo', codigo: 'MAT01' },
        });

        await expect(
            service.adicionarDisciplina(42, funcaoUsuario.Aluno, 9),
        ).resolves.toEqual({ id: 9, nome: 'Cálculo', codigo: 'MAT01' });

        expect(prisma.usuario_Disciplina.upsert).toHaveBeenCalledWith(
            expect.objectContaining({
                where: {
                    usuario_id_disciplina_id: {
                        usuario_id: 42,
                        disciplina_id: 9,
                    },
                },
                create: expect.objectContaining({
                    usuario_id: 42,
                    disciplina_id: 9,
                    funcao: funcaoUsuario.Aluno,
                    ativo: true,
                }),
                update: {
                    funcao: funcaoUsuario.Aluno,
                    ativo: true,
                },
            }),
        );
    });

    it('retorna NotFoundException ao remover vínculo inexistente', async () => {
        prisma.usuario_Disciplina.deleteMany.mockResolvedValue({ count: 0 });

        await expect(
            service.removerDisciplina(42, funcaoUsuario.Aluno, 9),
        ).rejects.toBeInstanceOf(NotFoundException);
    });

    it('remove o vínculo da disciplina do usuário', async () => {
        prisma.usuario_Disciplina.deleteMany.mockResolvedValue({ count: 1 });

        await expect(
            service.removerDisciplina(42, funcaoUsuario.Aluno, 9),
        ).resolves.toEqual({ disciplina_id: 9 });

        expect(prisma.usuario_Disciplina.deleteMany).toHaveBeenCalledWith({
            where: {
                usuario_id: 42,
                disciplina_id: 9,
                funcao: funcaoUsuario.Aluno,
            },
        });
    });

    it('promove o usuário a administrador', async () => {
        prisma.usuario.update.mockResolvedValue({
            id: 42,
            email: 'ana@example.com',
            is_admin: true,
        });

        await expect(service.tornarAdmin(42)).resolves.toMatchObject({
            id: 42,
            is_admin: true,
        });

        expect(prisma.usuario.update).toHaveBeenCalledWith(
            expect.objectContaining({
                where: { id: 42 },
                data: expect.objectContaining({ is_admin: true }),
            }),
        );
    });

    it('converte usuário inexistente ao promover em NotFoundException', async () => {
        prisma.usuario.update.mockRejectedValue(
            new Prisma.PrismaClientKnownRequestError('Record not found', {
                code: 'P2025',
                clientVersion: 'test',
            }),
        );

        await expect(service.tornarAdmin(404))
            .rejects.toBeInstanceOf(NotFoundException);
    });

    it('desativa um usuário sem removê-lo do banco', async () => {
        prisma.usuario.update.mockResolvedValue({
            id: 42,
            nome: 'Ana Silva',
            funcao: funcaoUsuario.Aluno,
            ativo: false,
        });

        await expect(service.desativarUsuario(42)).resolves.toMatchObject({
            id: 42,
            ativo: false,
        });

        expect(prisma.usuario.update).toHaveBeenCalledWith(
            expect.objectContaining({
                where: { id: 42 },
                data: expect.objectContaining({ ativo: false }),
                select: expect.objectContaining({
                    id: true,
                    nome: true,
                    funcao: true,
                    ativo: true,
                }),
            }),
        );
    });

    it('retorna NotFoundException ao desativar usuário inexistente', async () => {
        prisma.usuario.update.mockRejectedValue(
            new Prisma.PrismaClientKnownRequestError('Record not found', {
                code: 'P2025',
                clientVersion: 'test',
            }),
        );

        await expect(service.desativarUsuario(404))
            .rejects.toBeInstanceOf(NotFoundException);
    });

    it('converte usuário inexistente ao adicionar disciplina em BadRequestException', async () => {
        prisma.disciplinas.findFirst.mockResolvedValue({ id: 9 });
        prisma.usuario_Disciplina.upsert.mockRejectedValue(
            new Prisma.PrismaClientKnownRequestError('Foreign key constraint failed', {
                code: 'P2003',
                clientVersion: 'test',
            }),
        );

        await expect(
            service.adicionarDisciplina(404, funcaoUsuario.Aluno, 9),
        ).rejects.toBeInstanceOf(BadRequestException);
    });
});