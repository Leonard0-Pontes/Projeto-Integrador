import { modalidadePref } from "../../generated/prisma/enums";
export declare class CriarMonitoriaDto {
    solicitacao_id: number;
    data: string;
    horario_inicio: string;
    horario_fim: string;
    modalidade: modalidadePref;
    local?: string;
    link?: string;
}
