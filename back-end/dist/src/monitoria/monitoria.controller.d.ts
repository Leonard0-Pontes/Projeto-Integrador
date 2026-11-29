import { CancelarMonitoriaDto } from './dtos/cancelar-monitoria.dto';
import { CriarMonitoriaDto } from './dtos/criar-monitoria.dto';
import { MonitoriaService } from './monitoria.service';
import type { RequisicaoAutenticada } from "../auth/types/requisicao-autenticada.type";
export declare class MonitoriaController {
    private readonly monitoriaService;
    constructor(monitoriaService: MonitoriaService);
    criar(body: CriarMonitoriaDto, request: RequisicaoAutenticada): Promise<{
        solicitacao: {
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
        };
        monitor: {
            id: number;
            email: string;
            nome: string;
        };
    } & {
        solicitacao_id: number;
        data: Date;
        horario_inicio: Date;
        horario_fim: Date;
        modalidade: import("src/generated/prisma/enums").modalidadePref;
        local: string;
        link: string | null;
        id: number;
        status: import("src/generated/prisma/enums").statusMonitor;
        criado_em: Date;
        atualizado_em: Date;
        justificativa_cancel: string | null;
        monitor_id: number;
    }>;
    entrarNaMonitoria(id: number, request: RequisicaoAutenticada): Promise<{
        aluno_id: number;
        criado_em: Date;
        ativo: boolean;
        monitoria_id: number;
    }>;
    listar(request: RequisicaoAutenticada): Promise<({
        solicitacao: {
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
        };
        monitor: {
            id: number;
            email: string;
            nome: string;
        };
    } & {
        solicitacao_id: number;
        data: Date;
        horario_inicio: Date;
        horario_fim: Date;
        modalidade: import("src/generated/prisma/enums").modalidadePref;
        local: string;
        link: string | null;
        id: number;
        status: import("src/generated/prisma/enums").statusMonitor;
        criado_em: Date;
        atualizado_em: Date;
        justificativa_cancel: string | null;
        monitor_id: number;
    })[]>;
    listarDisponiveis(request: RequisicaoAutenticada): Promise<{
        participante_atual: boolean;
        participantes_ativos: number;
        limiteParticipantes: number;
        solicitacao: {
            aluno: {
                id: number;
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
        };
        monitor: {
            id: number;
            nome: string;
        };
        solicitacao_id: number;
        data: Date;
        horario_inicio: Date;
        horario_fim: Date;
        modalidade: import("src/generated/prisma/enums").modalidadePref;
        local: string;
        link: string | null;
        id: number;
        status: import("src/generated/prisma/enums").statusMonitor;
        criado_em: Date;
        atualizado_em: Date;
        justificativa_cancel: string | null;
        monitor_id: number;
    }[]>;
    buscarPorId(id: number, request: RequisicaoAutenticada): Promise<{
        solicitacao: {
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
        };
        monitor: {
            id: number;
            email: string;
            nome: string;
        };
    } & {
        solicitacao_id: number;
        data: Date;
        horario_inicio: Date;
        horario_fim: Date;
        modalidade: import("src/generated/prisma/enums").modalidadePref;
        local: string;
        link: string | null;
        id: number;
        status: import("src/generated/prisma/enums").statusMonitor;
        criado_em: Date;
        atualizado_em: Date;
        justificativa_cancel: string | null;
        monitor_id: number;
    }>;
    concluir(id: number, request: RequisicaoAutenticada): Promise<{
        solicitacao_id: number;
        data: Date;
        horario_inicio: Date;
        horario_fim: Date;
        modalidade: import("src/generated/prisma/enums").modalidadePref;
        local: string;
        link: string | null;
        id: number;
        status: import("src/generated/prisma/enums").statusMonitor;
        criado_em: Date;
        atualizado_em: Date;
        justificativa_cancel: string | null;
        monitor_id: number;
    }>;
    cancelar(id: number, body: CancelarMonitoriaDto, request: RequisicaoAutenticada): Promise<{
        solicitacao_id: number;
        data: Date;
        horario_inicio: Date;
        horario_fim: Date;
        modalidade: import("src/generated/prisma/enums").modalidadePref;
        local: string;
        link: string | null;
        id: number;
        status: import("src/generated/prisma/enums").statusMonitor;
        criado_em: Date;
        atualizado_em: Date;
        justificativa_cancel: string | null;
        monitor_id: number;
    }>;
    sairDaMonitoria(id: number, request: RequisicaoAutenticada): Promise<{
        mensagem: string;
    }>;
}
