import { UsuarioService } from './usuario.service';
import { CriarUsuarioDto } from './dtos/criar-usuario.dto';
import { funcaoUsuario } from "../generated/prisma/enums";
import { AdicionarDisciplinaDto } from './dtos/adicionar-disciplina.dto';
type RequisicaoAutenticada = {
    user: {
        id: number;
        funcao: funcaoUsuario;
    };
};
export declare class UsuarioController {
    private readonly usuariosService;
    constructor(usuariosService: UsuarioService);
    criarUsuario(body: CriarUsuarioDto): Promise<{
        id: number;
        criado_em: Date;
        atualizado_em: Date;
        funcao: funcaoUsuario;
        ativo: boolean;
        email: string;
        nome: string;
        curso: string;
        periodo: import("src/generated/prisma/enums").periodos;
        is_admin: boolean;
    }>;
    buscarMeuPerfil(request: RequisicaoAutenticada): Promise<{
        id: number;
        funcao: funcaoUsuario;
        email: string;
        nome: string;
        curso: string;
        periodo: import("src/generated/prisma/enums").periodos;
    }>;
    listarMinhasDisciplinas(request: RequisicaoAutenticada): Promise<{
        id: number;
        nome: string;
        codigo: string;
    }[]>;
    adicionarDisciplina(body: AdicionarDisciplinaDto, request: RequisicaoAutenticada): Promise<{
        id: number;
        nome: string;
        codigo: string;
    }>;
    removerDisciplina(disciplinaId: number, request: RequisicaoAutenticada): Promise<{
        disciplina_id: number;
    }>;
    tornarAdmin(id: number): Promise<{
        id: number;
        atualizado_em: Date;
        email: string;
        nome: string;
        is_admin: boolean;
    }>;
    listarUsuarios(): Promise<{
        id: number;
        criado_em: Date;
        atualizado_em: Date;
        funcao: funcaoUsuario;
        ativo: boolean;
        email: string;
        nome: string;
        curso: string;
        periodo: import("src/generated/prisma/enums").periodos;
        is_admin: boolean;
    }[]>;
    buscarUsuario(email: string): Promise<{
        id: number;
        criado_em: Date;
        atualizado_em: Date;
        funcao: funcaoUsuario;
        ativo: boolean;
        email: string;
        nome: string;
        curso: string;
        periodo: import("src/generated/prisma/enums").periodos;
        is_admin: boolean;
    }>;
}
export {};
