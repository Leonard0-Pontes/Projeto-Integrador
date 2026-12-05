import { UnauthorizedException } from '@nestjs/common';
import type { PrismaService } from 'src/prisma/prisma.service';
import { JwtStrategy } from './jwt.strategy';

jest.mock('@nestjs/passport', () => ({
    PassportStrategy: () => class MockPassportStrategy {},
}));

describe('JwtStrategy', () => {
    const prisma = {
        usuario: {
            findFirst: jest.fn(),
        },
    };
    const segredoAnterior = process.env.JWT_SECRET;
    let strategy: JwtStrategy;

    beforeAll(() => {
        process.env.JWT_SECRET = 'segredo-de-teste';
        strategy = new JwtStrategy(prisma as unknown as PrismaService);
    });

    afterAll(() => {
        if (segredoAnterior === undefined) {
            delete process.env.JWT_SECRET;
        } else {
            process.env.JWT_SECRET = segredoAnterior;
        }
    });

    beforeEach(() => {
        jest.clearAllMocks();
    });

    const payload = {
        sub: 7,
        nome: 'Ana',
        email: 'ana@example.com',
        funcao: 'Aluno' as const,
        curso: 'Computação',
        periodo: 'Primeiro' as const,
    };

    it('carrega o usuário ativo atual do banco para validar o token', async () => {
        const usuarioAtual = {
            id: 7,
            nome: 'Ana',
            email: 'ana@example.com',
            funcao: 'Aluno',
            curso: 'Computação',
            periodo: 'Primeiro',
        };
        prisma.usuario.findFirst.mockResolvedValue(usuarioAtual);

        await expect(strategy.validate(payload)).resolves.toEqual(usuarioAtual);
        expect(prisma.usuario.findFirst).toHaveBeenCalledWith({
            where: { id: 7, ativo: true },
            select: {
                id: true,
                nome: true,
                email: true,
                funcao: true,
                curso: true,
                periodo: true,
            },
        });
    });

    it('rejeita tokens de usuários desativados ou inexistentes', async () => {
        prisma.usuario.findFirst.mockResolvedValue(null);

        await expect(strategy.validate(payload))
            .rejects.toBeInstanceOf(UnauthorizedException);
    });
});
