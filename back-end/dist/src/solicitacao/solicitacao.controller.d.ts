import { SolicitacaoService } from './solicitacao.service';
import { CriarSolicitacaoDto } from './dtos/criar-solicitacao.dto';
import type { RequisicaoAutenticada } from "../auth/types/requisicao-autenticada.type";
export declare class SolicitacaoController {
    private readonly solicitacoesService;
    constructor(solicitacoesService: SolicitacaoService);
    criar(body: CriarSolicitacaoDto, request: RequisicaoAutenticada): Promise<{
        id: number;
        aluno_id: number;
        disciplina_id: number;
        assunto: string;
        descricao: string | null;
        preferencia_data: Date;
        preferencia_horario: Date;
        preferencia_modal: import("src/generated/prisma/enums").modalidadePref;
        preferencia_local: string | null;
        status: import("src/generated/prisma/enums").statusSolicit;
        criado_em: Date;
        atualizado_em: Date;
    }>;
    listar(request: RequisicaoAutenticada): Promise<({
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
        preferencia_modal: import("src/generated/prisma/enums").modalidadePref;
        preferencia_local: string | null;
        status: import("src/generated/prisma/enums").statusSolicit;
        criado_em: Date;
        atualizado_em: Date;
    })[]>;
    buscarPorId(id: number, request: RequisicaoAutenticada): Promise<{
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
        preferencia_modal: import("src/generated/prisma/enums").modalidadePref;
        preferencia_local: string | null;
        status: import("src/generated/prisma/enums").statusSolicit;
        criado_em: Date;
        atualizado_em: Date;
    }>;
}
