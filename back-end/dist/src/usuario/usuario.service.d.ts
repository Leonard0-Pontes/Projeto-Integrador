import { CriarUsuarioDto } from './dtos/criar-usuario.dto';
import { PrismaService } from "../prisma/prisma.service";
import { UsuarioModel } from "../generated/prisma/models";
import { funcaoUsuario } from "../generated/prisma/client";
export type UsuarioAutenticado = Omit<UsuarioModel, 'senha_hash'>;
export type UsuarioJwt = Pick<UsuarioModel, 'id' | 'nome' | 'email' | 'funcao' | 'curso' | 'periodo'>;
export declare class UsuarioService {
    private prisma;
    constructor(prisma: PrismaService);
    listarUsuarios(): Promise<{
        id: number;
        criado_em: Date;
        atualizado_em: Date;
        funcao: funcaoUsuario;
        ativo: boolean;
        email: string;
        nome: string;
        curso: string;
        periodo: import("src/generated/prisma/client").periodos;
        is_admin: boolean;
    }[]>;
    buscarUsuarioLogin(email: string): Promise<{
        id: number;
        criado_em: Date;
        atualizado_em: Date;
        funcao: funcaoUsuario;
        ativo: boolean;
        email: string;
        nome: string;
        senha_hash: string;
        curso: string;
        periodo: import("src/generated/prisma/client").periodos;
        is_admin: boolean;
    } | null>;
    buscarUsuario(email: string): Promise<{
        id: number;
        criado_em: Date;
        atualizado_em: Date;
        funcao: funcaoUsuario;
        ativo: boolean;
        email: string;
        nome: string;
        curso: string;
        periodo: import("src/generated/prisma/client").periodos;
        is_admin: boolean;
    }>;
    buscarMeuPerfil(id: number): Promise<{
        id: number;
        funcao: funcaoUsuario;
        email: string;
        nome: string;
        curso: string;
        periodo: import("src/generated/prisma/client").periodos;
    }>;
    listarDisciplinas(usuarioId: number, funcao: funcaoUsuario): Promise<{
        id: number;
        nome: string;
        codigo: string;
    }[]>;
    adicionarDisciplina(usuarioId: number, funcao: funcaoUsuario, disciplinaId: number): Promise<{
        id: number;
        nome: string;
        codigo: string;
    }>;
    removerDisciplina(usuarioId: number, funcao: funcaoUsuario, disciplinaId: number): Promise<{
        disciplina_id: number;
    }>;
    criarNovoUsuario(dados: CriarUsuarioDto): Promise<{
        id: number;
        criado_em: Date;
        atualizado_em: Date;
        funcao: funcaoUsuario;
        ativo: boolean;
        email: string;
        nome: string;
        curso: string;
        periodo: import("src/generated/prisma/client").periodos;
        is_admin: boolean;
    }>;
    tornarAdmin(id: number): Promise<{
        id: number;
        atualizado_em: Date;
        email: string;
        nome: string;
        is_admin: boolean;
    }>;
}
