"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MonitoriaService = void 0;
const common_1 = require("@nestjs/common");
const enums_1 = require("../generated/prisma/enums");
const client_1 = require("../generated/prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const funcoes_comuns_util_1 = require("../common/utils/funcoes-comuns.util");
const limiteParticipantes = 10;
let MonitoriaService = class MonitoriaService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async criar(dados, monitorId) {
        const solicitacao = await this.prisma.solicitacoes.findUnique({
            where: { id: dados.solicitacao_id },
        });
        if (!solicitacao) {
            throw new common_1.NotFoundException('Solicitação não encontrada.');
        }
        if (solicitacao.status !== enums_1.statusSolicit.Pendente) {
            throw new common_1.BadRequestException('Esta solicitação já foi aceita ou não está disponível.');
        }
        const vinculo = await this.prisma.usuario_Disciplina.findFirst({
            where: {
                usuario_id: monitorId,
                disciplina_id: solicitacao.disciplina_id,
                funcao: enums_1.funcaoUsuario.Monitor,
                ativo: true,
            },
            select: { id: true },
        });
        if (!vinculo) {
            throw new common_1.BadRequestException('Você não está vinculado a esta disciplina.');
        }
        if (dados.modalidade === enums_1.modalidadePref.Presencial && !dados.local?.trim()) {
            throw new common_1.BadRequestException('É necessário informar o local para uma monitoria presencial.');
        }
        if (dados.modalidade === enums_1.modalidadePref.Online && !dados.link) {
            throw new common_1.BadRequestException('É necessário informar o link para uma monitoria online.');
        }
        if (dados.modalidade !== enums_1.modalidadePref.Presencial &&
            dados.modalidade !== enums_1.modalidadePref.Online) {
            throw new common_1.BadRequestException('A modalidade da monitoria deve ser Presencial ou Online.');
        }
        const inicioEmMinutos = (0, funcoes_comuns_util_1.horarioEmMinutos)(dados.horario_inicio);
        const fimEmMinutos = (0, funcoes_comuns_util_1.horarioEmMinutos)(dados.horario_fim);
        if (fimEmMinutos <= inicioEmMinutos) {
            throw new common_1.BadRequestException('O horário de fim deve ser posterior ao horário de início.');
        }
        const agora = new Date();
        try {
            return await this.prisma.$transaction(async (tx) => {
                const monitoria = await tx.monitoria.create({
                    data: {
                        solicitacao_id: solicitacao.id,
                        monitor_id: monitorId,
                        data: (0, funcoes_comuns_util_1.paraData)(dados.data),
                        horario_inicio: (0, funcoes_comuns_util_1.paraHorario)(dados.horario_inicio),
                        horario_fim: (0, funcoes_comuns_util_1.paraHorario)(dados.horario_fim),
                        modalidade: dados.modalidade,
                        local: dados.modalidade === 'Presencial'
                            ? dados.local.trim()
                            : '',
                        link: dados.modalidade === 'Online'
                            ? dados.link
                            : null,
                        status: enums_1.statusMonitor.Marcada,
                        criado_em: agora,
                        atualizado_em: agora,
                        participantes: {
                            create: {
                                aluno: { connect: { id: solicitacao.aluno_id } },
                                criado_em: agora,
                            },
                        },
                    },
                    include: {
                        solicitacao: true,
                        monitor: {
                            select: { id: true, nome: true, email: true },
                        },
                    },
                });
                await tx.solicitacoes.update({
                    where: { id: solicitacao.id },
                    data: {
                        status: enums_1.statusSolicit.Aceita,
                        atualizado_em: agora,
                    },
                });
                return monitoria;
            });
        }
        catch (error) {
            if (error &&
                typeof error === 'object' &&
                'code' in error &&
                error.code === 'P2002') {
                throw new common_1.BadRequestException('Esta solicitação já possui uma monitoria.');
            }
            throw error;
        }
    }
    async listar(userId, funcao) {
        return this.prisma.monitoria.findMany({
            where: funcao === enums_1.funcaoUsuario.Monitor
                ? { monitor_id: userId }
                : { solicitacao: { aluno_id: userId } },
            include: {
                solicitacao: {
                    include: {
                        aluno: { select: { id: true, nome: true, email: true } },
                        disciplina: { select: { id: true, nome: true, codigo: true } },
                    },
                },
                monitor: { select: { id: true, nome: true, email: true } },
            },
            orderBy: { data: 'asc' },
        });
    }
    async listarDisponiveis(userId) {
        const monitorias = await this.prisma.monitoria.findMany({
            where: {
                status: enums_1.statusMonitor.Marcada,
                monitor_id: { not: userId },
            },
            include: {
                solicitacao: {
                    include: {
                        aluno: {
                            select: { id: true, nome: true },
                        },
                        disciplina: {
                            select: { id: true, nome: true, codigo: true },
                        },
                    },
                },
                monitor: {
                    select: { id: true, nome: true },
                },
                participantes: {
                    where: {
                        aluno_id: userId,
                        ativo: true,
                    },
                    select: { aluno_id: true },
                },
                _count: {
                    select: {
                        participantes: {
                            where: { ativo: true },
                        },
                    },
                },
            },
            orderBy: { data: 'asc' },
        });
        return monitorias.map(({ participantes, _count, ...monitoria }) => ({
            ...monitoria,
            participante_atual: participantes.length > 0,
            participantes_ativos: _count.participantes,
            limiteParticipantes,
        }));
    }
    async buscarPorId(id, userId, funcao) {
        const monitoria = await this.prisma.monitoria.findFirst({
            where: {
                id,
                ...(funcao === enums_1.funcaoUsuario.Monitor
                    ? { monitor_id: userId }
                    : { solicitacao: { aluno_id: userId } }),
            },
            include: {
                solicitacao: {
                    include: {
                        aluno: { select: { id: true, nome: true, email: true } },
                        disciplina: { select: { id: true, nome: true, codigo: true } },
                    },
                },
                monitor: { select: { id: true, nome: true, email: true } },
            },
        });
        if (!monitoria) {
            throw new common_1.NotFoundException('Monitoria não encontrada.');
        }
        return monitoria;
    }
    async concluir(id, monitorId) {
        const monitoria = await this.prisma.monitoria.findFirst({
            where: { id, monitor_id: monitorId },
        });
        if (!monitoria) {
            throw new common_1.NotFoundException('Monitoria não encontrada.');
        }
        if (monitoria.status !== enums_1.statusMonitor.Marcada) {
            throw new common_1.BadRequestException('Apenas monitorias marcadas podem ser concluídas.');
        }
        return this.prisma.monitoria.update({
            where: { id },
            data: {
                status: enums_1.statusMonitor.Concluida,
                atualizado_em: new Date(),
            },
        });
    }
    async cancelar(id, userId, funcao, justificativa) {
        const justificativaTratada = justificativa?.trim();
        if (!justificativaTratada) {
            throw new common_1.BadRequestException('É obrigatório informar uma justificativa.');
        }
        const monitoria = await this.prisma.monitoria.findFirst({
            where: {
                id,
                ...(funcao === enums_1.funcaoUsuario.Monitor
                    ? { monitor_id: userId }
                    : { solicitacao: { aluno_id: userId } }),
            },
        });
        if (!monitoria) {
            throw new common_1.NotFoundException('Monitoria não encontrada.');
        }
        if (monitoria.status === enums_1.statusMonitor.Concluida) {
            throw new common_1.BadRequestException('Uma monitoria concluída não pode ser cancelada.');
        }
        if (monitoria.status === enums_1.statusMonitor.Cancelada) {
            throw new common_1.BadRequestException('Esta monitoria já está cancelada.');
        }
        return this.prisma.monitoria.update({
            where: { id },
            data: {
                status: enums_1.statusMonitor.Cancelada,
                justificativa_cancel: justificativaTratada,
                atualizado_em: new Date(),
            },
        });
    }
    async entrarNaMonitoria(id, alunoId) {
        try {
            return await this.prisma.$transaction(async (tx) => {
                const monitoria = await tx.monitoria.findUnique({
                    where: { id },
                    select: { id: true, monitor_id: true, status: true },
                });
                if (!monitoria) {
                    throw new common_1.NotFoundException('Monitoria não encontrada.');
                }
                if (monitoria.status !== enums_1.statusMonitor.Marcada) {
                    throw new common_1.BadRequestException('Só é possível participar de monitorias marcadas.');
                }
                if (monitoria.monitor_id === alunoId) {
                    throw new common_1.BadRequestException('O monitor não pode participar da própria monitoria.');
                }
                const chave = {
                    monitoria_id_aluno_id: {
                        monitoria_id: id,
                        aluno_id: alunoId,
                    },
                };
                const inscricao = await tx.participante_Monitoria.findUnique({
                    where: chave,
                });
                if (inscricao?.ativo) {
                    throw new common_1.ConflictException('Você já está inscrito nesta monitoria.');
                }
                const quantidade = await tx.participante_Monitoria.count({
                    where: {
                        monitoria_id: id,
                        ativo: true,
                    },
                });
                if (quantidade >= limiteParticipantes) {
                    throw new common_1.ConflictException('Esta monitoria já atingiu o limite de participantes.');
                }
                if (inscricao) {
                    return tx.participante_Monitoria.update({
                        where: chave,
                        data: { ativo: true },
                    });
                }
                return tx.participante_Monitoria.create({
                    data: {
                        monitoria: { connect: { id } },
                        aluno: { connect: { id: alunoId } },
                        criado_em: new Date(),
                        ativo: true,
                    },
                });
            }, { isolationLevel: client_1.Prisma.TransactionIsolationLevel.Serializable });
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError &&
                (error.code === 'P2002' || error.code === 'P2034')) {
                throw new common_1.ConflictException('A inscrição não foi concluída. Atualize a lista e tente novamente.');
            }
            throw error;
        }
    }
    async sairDaMonitoria(id, alunoId) {
        return this.prisma.$transaction(async (tx) => {
            const monitoria = await tx.monitoria.findUnique({
                where: { id },
                select: {
                    id: true,
                    monitor_id: true,
                    status: true,
                },
            });
            if (!monitoria) {
                throw new common_1.NotFoundException('Monitoria não encontrada.');
            }
            if (monitoria.status !== enums_1.statusMonitor.Marcada) {
                throw new common_1.BadRequestException('Só é possível sair de uma monitoria marcada.');
            }
            if (monitoria.monitor_id === alunoId) {
                throw new common_1.BadRequestException('O monitor responsável não pode sair da própria monitoria.');
            }
            const resultado = await tx.participante_Monitoria.updateMany({
                where: {
                    monitoria_id: id,
                    aluno_id: alunoId,
                    ativo: true,
                },
                data: { ativo: false },
            });
            if (resultado.count === 0) {
                throw new common_1.NotFoundException('Você não está inscrito nesta monitoria.');
            }
            return { mensagem: 'Você saiu da monitoria.' };
        });
    }
};
exports.MonitoriaService = MonitoriaService;
exports.MonitoriaService = MonitoriaService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MonitoriaService);
//# sourceMappingURL=monitoria.service.js.map