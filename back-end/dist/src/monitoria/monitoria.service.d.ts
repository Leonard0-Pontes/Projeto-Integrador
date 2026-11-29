import { funcaoUsuario, statusMonitor, statusSolicit, modalidadePref } from "../generated/prisma/enums";
import { PrismaService } from "../prisma/prisma.service";
import { CriarMonitoriaDto } from './dtos/criar-monitoria.dto';
export declare class MonitoriaService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    criar(dados: CriarMonitoriaDto, monitorId: number): Promise<{
        solicitacao: {
            id: number;
            aluno_id: number;
            disciplina_id: number;
            assunto: string;
            descricao: string | null;
            preferencia_data: Date;
            preferencia_horario: Date;
            preferencia_modal: modalidadePref;
            preferencia_local: string | null;
            status: statusSolicit;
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
        modalidade: modalidadePref;
        local: string;
        link: string | null;
        id: number;
        status: statusMonitor;
        criado_em: Date;
        atualizado_em: Date;
        justificativa_cancel: string | null;
        monitor_id: number;
    }>;
    listar(userId: number, funcao: funcaoUsuario): Promise<({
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
            preferencia_modal: modalidadePref;
            preferencia_local: string | null;
            status: statusSolicit;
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
        modalidade: modalidadePref;
        local: string;
        link: string | null;
        id: number;
        status: statusMonitor;
        criado_em: Date;
        atualizado_em: Date;
        justificativa_cancel: string | null;
        monitor_id: number;
    })[]>;
    listarDisponiveis(userId: number): Promise<{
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
            preferencia_modal: modalidadePref;
            preferencia_local: string | null;
            status: statusSolicit;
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
        modalidade: modalidadePref;
        local: string;
        link: string | null;
        id: number;
        status: statusMonitor;
        criado_em: Date;
        atualizado_em: Date;
        justificativa_cancel: string | null;
        monitor_id: number;
    }[]>;
    buscarPorId(id: number, userId: number, funcao: funcaoUsuario): Promise<{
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
            preferencia_modal: modalidadePref;
            preferencia_local: string | null;
            status: statusSolicit;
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
        modalidade: modalidadePref;
        local: string;
        link: string | null;
        id: number;
        status: statusMonitor;
        criado_em: Date;
        atualizado_em: Date;
        justificativa_cancel: string | null;
        monitor_id: number;
    }>;
    concluir(id: number, monitorId: number): Promise<{
        solicitacao_id: number;
        data: Date;
        horario_inicio: Date;
        horario_fim: Date;
        modalidade: modalidadePref;
        local: string;
        link: string | null;
        id: number;
        status: statusMonitor;
        criado_em: Date;
        atualizado_em: Date;
        justificativa_cancel: string | null;
        monitor_id: number;
    }>;
    cancelar(id: number, userId: number, funcao: funcaoUsuario, justificativa: string): Promise<{
        solicitacao_id: number;
        data: Date;
        horario_inicio: Date;
        horario_fim: Date;
        modalidade: modalidadePref;
        local: string;
        link: string | null;
        id: number;
        status: statusMonitor;
        criado_em: Date;
        atualizado_em: Date;
        justificativa_cancel: string | null;
        monitor_id: number;
    }>;
    entrarNaMonitoria(id: number, alunoId: number): Promise<{
        aluno_id: number;
        criado_em: Date;
        ativo: boolean;
        monitoria_id: number;
    }>;
    sairDaMonitoria(id: number, alunoId: number): Promise<{
        mensagem: string;
    }>;
}
