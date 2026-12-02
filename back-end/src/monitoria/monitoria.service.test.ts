import {
    BadRequestException,
    ConflictException,
    NotFoundException,
} from '@nestjs/common';
import {
    funcaoUsuario,
    modalidadePref,
    statusMonitor,
    statusSolicit,
} from 'src/generated/prisma/enums';
import type { PrismaService } from 'src/prisma/prisma.service';
import type { CriarMonitoriaDto } from './dtos/criar-monitoria.dto';
import { MonitoriaService } from './monitoria.service';

describe('MonitoriaService', () => {
    const prisma = {
        solicitacoes: {
            findUnique: jest.fn(),
            update: jest.fn(),
        },
        usuario_Disciplina: {
            findFirst: jest.fn(),
        },
        monitoria: {
            findMany: jest.fn(),
            findFirst: jest.fn(),
            update: jest.fn(),
        },
        $transaction: jest.fn(),
    };

    const transacao = {
        monitoria: {
            create: jest.fn(),
            findUnique: jest.fn(),
        },
        solicitacoes: {
            update: jest.fn(),
        },
        participante_Monitoria: {
            findUnique: jest.fn(),
            count: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
            updateMany: jest.fn(),
        },
    };

    const service = new MonitoriaService(prisma as unknown as PrismaService);

    const solicitacaoPendente = {
        id: 5,
        status: statusSolicit.Pendente,
        disciplina_id: 7,
        aluno_id: 9,
    };

    function dadosMonitoria(
        alteracoes: Partial<CriarMonitoriaDto> = {},
    ): CriarMonitoriaDto {
        return {
            solicitacao_id: 5,
            data: '2026-12-10',
            horario_inicio: '14:00',
            horario_fim: '15:00',
            modalidade: modalidadePref.Presencial,
            local: ' Sala 10 ',
            ...alteracoes,
        };
    }

    beforeEach(() => {
        jest.resetAllMocks();

        prisma.$transaction.mockImplementation(async callback =>
            callback(transacao),
        );

        prisma.solicitacoes.findUnique.mockResolvedValue(solicitacaoPendente);
        prisma.usuario_Disciplina.findFirst.mockResolvedValue({ id: 3 });

        transacao.monitoria.create.mockResolvedValue({ id: 20 });
        transacao.solicitacoes.update.mockResolvedValue({});
        transacao.monitoria.findUnique.mockResolvedValue({
            id: 20,
            monitor_id: 11,
            status: statusMonitor.Marcada,
        });
        transacao.participante_Monitoria.findUnique.mockResolvedValue(null);
        transacao.participante_Monitoria.count.mockResolvedValue(0);
        transacao.participante_Monitoria.create.mockResolvedValue({
            monitoria_id: 20,
            aluno_id: 12,
            ativo: true,
        });
        transacao.participante_Monitoria.update.mockResolvedValue({
            monitoria_id: 20,
            aluno_id: 12,
            ativo: true,
        });
        transacao.participante_Monitoria.updateMany.mockResolvedValue({ count: 1 });
    });

    describe('criar', () => {
        it('rejeita solicitação inexistente', async () => {
            prisma.solicitacoes.findUnique.mockResolvedValue(null);

            await expect(service.criar(dadosMonitoria(), 11))
                .rejects.toBeInstanceOf(NotFoundException);

            expect(prisma.$transaction).not.toHaveBeenCalled();
        });

        it('rejeita solicitação que não está pendente', async () => {
            prisma.solicitacoes.findUnique.mockResolvedValue({
                ...solicitacaoPendente,
                status: statusSolicit.Aceita,
            });

            await expect(service.criar(dadosMonitoria(), 11))
                .rejects.toBeInstanceOf(BadRequestException);

            expect(prisma.usuario_Disciplina.findFirst).not.toHaveBeenCalled();
        });

        it('rejeita monitor sem vínculo ativo com a disciplina', async () => {
            prisma.usuario_Disciplina.findFirst.mockResolvedValue(null);

            await expect(service.criar(dadosMonitoria(), 11))
                .rejects.toBeInstanceOf(BadRequestException);

            expect(prisma.$transaction).not.toHaveBeenCalled();
        });

        it('exige local para modalidade presencial', async () => {
            await expect(
                service.criar(dadosMonitoria({ local: '   ' }), 11),
            ).rejects.toBeInstanceOf(BadRequestException);

            expect(prisma.$transaction).not.toHaveBeenCalled();
        });

        it('exige link para modalidade online', async () => {
            await expect(
                service.criar(
                    dadosMonitoria({
                        modalidade: modalidadePref.Online,
                        local: undefined,
                        link: undefined,
                    }),
                    11,
                ),
            ).rejects.toBeInstanceOf(BadRequestException);
        });

        it('exige que o horário final seja posterior ao inicial', async () => {
            await expect(
                service.criar(
                    dadosMonitoria({
                        horario_inicio: '15:00',
                        horario_fim: '14:00',
                    }),
                    11,
                ),
            ).rejects.toBeInstanceOf(BadRequestException);
        });

        it('cria a monitoria e atualiza a solicitação na mesma transação', async () => {
            await expect(service.criar(dadosMonitoria(), 11))
                .resolves.toEqual({ id: 20 });

            expect(prisma.$transaction).toHaveBeenCalledTimes(1);
            expect(transacao.monitoria.create).toHaveBeenCalledWith(
                expect.objectContaining({
                    data: expect.objectContaining({
                        solicitacao_id: 5,
                        monitor_id: 11,
                        modalidade: modalidadePref.Presencial,
                        local: 'Sala 10',
                        link: null,
                        status: statusMonitor.Marcada,
                        data: new Date('2026-12-10T00:00:00.000Z'),
                        horario_inicio: new Date('2026-01-01T14:00:00.000Z'),
                        horario_fim: new Date('2026-01-01T15:00:00.000Z'),
                        participantes: {
                            create: expect.objectContaining({
                                aluno: { connect: { id: 9 } },
                            }),
                        },
                    }),
                }),
            );
            expect(transacao.solicitacoes.update).toHaveBeenCalledWith(
                expect.objectContaining({
                    where: { id: 5 },
                    data: expect.objectContaining({ status: statusSolicit.Aceita }),
                }),
            );
        });

        it('rejeita quando a solicitação já possui monitoria', async () => {
            transacao.monitoria.create.mockRejectedValue({ code: 'P2002' });

            await expect(service.criar(dadosMonitoria(), 11))
                .rejects.toBeInstanceOf(BadRequestException);

            expect(transacao.solicitacoes.update).not.toHaveBeenCalled();
        });
    });

    describe('listar', () => {
        it('filtra monitorias de monitores pelo ID do monitor', async () => {
            prisma.monitoria.findMany.mockResolvedValue([]);

            await service.listar(11, funcaoUsuario.Monitor);

            expect(prisma.monitoria.findMany).toHaveBeenCalledWith(
                expect.objectContaining({ where: { monitor_id: 11 } }),
            );
        });

        it('filtra monitorias de alunos pelo dono da solicitação', async () => {
            prisma.monitoria.findMany.mockResolvedValue([]);

            await service.listar(12, funcaoUsuario.Aluno);

            expect(prisma.monitoria.findMany).toHaveBeenCalledWith(
                expect.objectContaining({
                    where: { solicitacao: { aluno_id: 12 } },
                }),
            );
        });
    });

    describe('listarDisponiveis', () => {
        it('calcula participação e quantidade de participantes ativos', async () => {
            prisma.monitoria.findMany.mockResolvedValue([
                {
                    id: 20,
                    participantes: [{ aluno_id: 12 }],
                    _count: { participantes: 4 },
                },
                {
                    id: 21,
                    participantes: [],
                    _count: { participantes: 2 },
                },
            ]);

            const resultado = await service.listarDisponiveis(12);

            expect(resultado).toEqual([
                {
                    id: 20,
                    participante_atual: true,
                    participantes_ativos: 4,
                    limiteParticipantes: 10,
                },
                {
                    id: 21,
                    participante_atual: false,
                    participantes_ativos: 2,
                    limiteParticipantes: 10,
                },
            ]);
        });
    });

    describe('concluir', () => {
        it('permite concluir uma monitoria marcada', async () => {
            prisma.monitoria.findFirst.mockResolvedValue({
                id: 20,
                status: statusMonitor.Marcada,
            });
            prisma.monitoria.update.mockResolvedValue({
                id: 20,
                status: statusMonitor.Concluida,
            });

            await service.concluir(20, 11);

            expect(prisma.monitoria.update).toHaveBeenCalledWith(
                expect.objectContaining({
                    where: { id: 20 },
                    data: expect.objectContaining({
                        status: statusMonitor.Concluida,
                    }),
                }),
            );
        });

        it('não permite concluir monitoria que não está marcada', async () => {
            prisma.monitoria.findFirst.mockResolvedValue({
                id: 20,
                status: statusMonitor.Cancelada,
            });

            await expect(service.concluir(20, 11))
                .rejects.toBeInstanceOf(BadRequestException);

            expect(prisma.monitoria.update).not.toHaveBeenCalled();
        });
    });

    describe('cancelar', () => {
        it('exige justificativa não vazia', async () => {
            await expect(
                service.cancelar(20, 11, funcaoUsuario.Monitor, '   '),
            ).rejects.toBeInstanceOf(BadRequestException);

            expect(prisma.monitoria.findFirst).not.toHaveBeenCalled();
        });

        it('salva a justificativa sem espaços extras', async () => {
            prisma.monitoria.findFirst.mockResolvedValue({
                id: 20,
                status: statusMonitor.Marcada,
            });
            prisma.monitoria.update.mockResolvedValue({ id: 20 });

            await service.cancelar(
                20,
                11,
                funcaoUsuario.Monitor,
                '  conflito de horário  ',
            );

            expect(prisma.monitoria.update).toHaveBeenCalledWith(
                expect.objectContaining({
                    where: { id: 20 },
                    data: expect.objectContaining({
                        status: statusMonitor.Cancelada,
                        justificativa_cancel: 'conflito de horário',
                    }),
                }),
            );
        });

        it('não permite cancelar monitoria concluída', async () => {
            prisma.monitoria.findFirst.mockResolvedValue({
                id: 20,
                status: statusMonitor.Concluida,
            });

            await expect(
                service.cancelar(20, 11, funcaoUsuario.Monitor, 'Motivo'),
            ).rejects.toBeInstanceOf(BadRequestException);

            expect(prisma.monitoria.update).not.toHaveBeenCalled();
        });
    });

    describe('entrarNaMonitoria', () => {
        it('não permite que o monitor participe da própria monitoria', async () => {
            transacao.monitoria.findUnique.mockResolvedValue({
                id: 20,
                monitor_id: 12,
                status: statusMonitor.Marcada,
            });

            await expect(service.entrarNaMonitoria(20, 12))
                .rejects.toBeInstanceOf(BadRequestException);

            expect(transacao.participante_Monitoria.create).not.toHaveBeenCalled();
        });

        it('rejeita inscrição duplicada', async () => {
            transacao.participante_Monitoria.findUnique.mockResolvedValue({
                ativo: true,
            });

            await expect(service.entrarNaMonitoria(20, 12))
                .rejects.toBeInstanceOf(ConflictException);
        });

        it('rejeita inscrição quando o limite de participantes foi atingido', async () => {
            transacao.participante_Monitoria.count.mockResolvedValue(10);

            await expect(service.entrarNaMonitoria(20, 12))
                .rejects.toBeInstanceOf(ConflictException);

            expect(transacao.participante_Monitoria.create).not.toHaveBeenCalled();
        });

        it('cria inscrição para aluno que ainda não participa', async () => {
            await service.entrarNaMonitoria(20, 12);

            expect(transacao.participante_Monitoria.create).toHaveBeenCalledWith(
                expect.objectContaining({
                    data: expect.objectContaining({
                        monitoria: { connect: { id: 20 } },
                        aluno: { connect: { id: 12 } },
                        ativo: true,
                    }),
                }),
            );
        });

        it('reativa inscrição anterior que estava inativa', async () => {
            transacao.participante_Monitoria.findUnique.mockResolvedValue({
                ativo: false,
            });

            await service.entrarNaMonitoria(20, 12);

            expect(transacao.participante_Monitoria.update).toHaveBeenCalledWith(
                expect.objectContaining({
                    data: { ativo: true },
                }),
            );
        });
    });

    describe('sairDaMonitoria', () => {
        it('desativa a inscrição ativa do aluno', async () => {
            await expect(service.sairDaMonitoria(20, 12))
                .resolves.toEqual({ mensagem: 'Você saiu da monitoria.' });

            expect(transacao.participante_Monitoria.updateMany).toHaveBeenCalledWith({
                where: {
                    monitoria_id: 20,
                    aluno_id: 12,
                    ativo: true,
                },
                data: { ativo: false },
            });
        });

        it('retorna não encontrado se o aluno não estava inscrito', async () => {
            transacao.participante_Monitoria.updateMany.mockResolvedValue({ count: 0 });

            await expect(service.sairDaMonitoria(20, 12))
                .rejects.toBeInstanceOf(NotFoundException);
        });
    });
});