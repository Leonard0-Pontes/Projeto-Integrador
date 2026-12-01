import { Strategy } from 'passport-local';
import { AuthService } from '../auth.service';
declare const LocalStrategy_base: new (...args: [] | [options: import("passport-local").IStrategyOptionsWithRequest] | [options: import("passport-local").IStrategyOptions]) => Strategy & {
    validate(...args: any[]): unknown;
};
export declare class LocalStrategy extends LocalStrategy_base {
    private readonly authService;
    constructor(authService: AuthService);
    validate(email: string, senha: string): Promise<{
        id: number;
        criado_em: Date;
        atualizado_em: Date;
        funcao: import("../../generated/prisma/enums").funcaoUsuario;
        ativo: boolean;
        email: string;
        nome: string;
        curso: string;
        periodo: import("../../generated/prisma/enums").periodos;
        is_admin: boolean;
    }>;
}
export {};
