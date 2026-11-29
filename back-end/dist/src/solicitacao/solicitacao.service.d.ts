import { CriarSolicitacaoDto } from './dtos/criar-solicitacao.dto';
import { PrismaService } from "../prisma/prisma.service";
import { funcaoUsuario } from "../generated/prisma/client";
export declare class SolicitacaoService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    criar(dados: CriarSolicitacaoDto, userId: number): Promise<{
        id: number;
        aluno_id: number;
        disciplina_id: number;
        assunto: string;
        descricao: string | null;
        preferencia_data: Date;
        preferencia_horario: Date;
        preferencia_modal: import("src/generated/prisma/client").modalidadePref;
        preferencia_local: string | null;
        status: import("src/generated/prisma/client").statusSolicit;
        criado_em: Date;
        atualizado_em: Date;
    }>;
    listar(userId: number, funcao: funcaoUsuario): Promise<({
        aluno: {
            id: number;
            email: string;
            nome: string;
        };
        disciplina: {
            id: number;
            nome: string;
            codigo: string;
        };
    } & {
        id: number;
        aluno_id: number;
        disciplina_id: number;
        assunto: string;
        descricao: string | null;
        preferencia_data: Date;
        preferencia_horario: Date;
        preferencia_modal: import("src/generated/prisma/client").modalidadePref;
        preferencia_local: string | null;
        status: import("src/generated/prisma/client").statusSolicit;
        criado_em: Date;
        atualizado_em: Date;
    })[]>;
    buscarPorId(id: number, userId: number, funcao: funcaoUsuario): Promise<{
        aluno: {
            id: number;
            email: string;
            nome: string;
        };
        disciplina: {
            id: number;
            nome: string;
            codigo: string;
        };
    } & {
        id: number;
        aluno_id: number;
        disciplina_id: number;
        assunto: string;
        descricao: string | null;
        preferencia_data: Date;
        preferencia_horario: Date;
        preferencia_modal: import("src/generated/prisma/client").modalidadePref;
        preferencia_local: string | null;
        status: import("src/generated/prisma/client").statusSolicit;
        criado_em: Date;
        atualizado_em: Date;
    }>;
}
