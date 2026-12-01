import { JwtService } from '@nestjs/jwt';
import { UsuarioAutenticado, UsuarioService } from '../usuario/usuario.service';
export declare class AuthService {
    private readonly usuarioService;
    private readonly jwtService;
    constructor(usuarioService: UsuarioService, jwtService: JwtService);
    validarUsuario(email: string, senha: string): Promise<{
        id: number;
        criado_em: Date;
        atualizado_em: Date;
        funcao: import("../generated/prisma/enums").funcaoUsuario;
        ativo: boolean;
        email: string;
        nome: string;
        curso: string;
        periodo: import("../generated/prisma/enums").periodos;
        is_admin: boolean;
    } | null>;
    login(usuario: UsuarioAutenticado): {
        accessToken: string;
    };
}
