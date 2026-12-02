jest.mock('@nestjs/jwt', () => ({
    JwtService: class MockJwtService { },
}));

jest.mock('bcrypt', () => ({
    compare: jest.fn(),
}));

import * as bcrypt from 'bcrypt';
import type { JwtService } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { UsuarioService, UsuarioAutenticado } from '../usuario/usuario.service';

describe('AuthService', () => {
    const usuario = {
        id: 7,
        nome: 'Ana',
        email: 'ana@example.com',
        senha_hash: 'hash-armazenado',
        funcao: 'Aluno',
        curso: 'Computação',
        periodo: 'Primeiro',
        is_admin: false,
    } as unknown as UsuarioAutenticado & { senha_hash: string };

    const usuarioService = {
        buscarUsuarioLogin: jest.fn(),
    };
    const jwtServiceMock = {
        sign: jest.fn(),
    };

    const compareMock = bcrypt.compare as jest.MockedFunction<
        (data: string, encrypted: string) => Promise<boolean>
    >;

    let service: AuthService;

    beforeEach(() => {
        jest.clearAllMocks();
        compareMock.mockReset();
        service = new AuthService(
            usuarioService as unknown as UsuarioService,
            jwtServiceMock as unknown as JwtService,
        );
    });

    it('retorna null quando o e-mail não existe', async () => {
        usuarioService.buscarUsuarioLogin.mockResolvedValue(null);

        await expect(service.validarUsuario('ausente@example.com', 'senha'))
            .resolves.toBeNull();
    });

    it('retorna null quando a senha não confere', async () => {
        usuarioService.buscarUsuarioLogin.mockResolvedValue(usuario);
        compareMock.mockResolvedValue(false);

        await expect(service.validarUsuario(usuario.email, 'incorreta'))
            .resolves.toBeNull();
    });

    it('retorna o usuário sem o hash quando a senha confere', async () => {
        usuarioService.buscarUsuarioLogin.mockResolvedValue(usuario);
        compareMock.mockResolvedValue(true);

        const resultado = await service.validarUsuario(usuario.email, 'correta');

        expect(resultado).not.toHaveProperty('senha_hash');
        expect(resultado).toMatchObject({
            id: usuario.id,
            email: usuario.email,
        });
    });

    it('assina um JWT com os dados esperados do usuário', () => {
        jwtServiceMock.sign.mockReturnValue('token-assinado');

        expect(service.login(usuario)).toEqual({ accessToken: 'token-assinado' });
        expect(jwtServiceMock.sign).toHaveBeenCalledWith({
            sub: usuario.id,
            nome: usuario.nome,
            email: usuario.email,
            funcao: usuario.funcao,
            curso: usuario.curso,
            periodo: usuario.periodo,
        });
    });
});