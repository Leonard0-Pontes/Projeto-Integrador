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
import { Prisma } from 'src/generated/prisma/client';
import type { PrismaService } from 'src/prisma/prisma.service';
import type { CriarMonitoriaDto } from './dtos/criar-monitoria.dto';
import { MonitoriaService } from './monitoria.service';
import { CacheService } from '../cache/cache.service';

describe('MonitoriaService', () => {
    const prisma = {
        solicitacoes: {
            findMany: jest.fn(),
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
        solicitacoes: {
            findUnique: jest.fn(),
            updateMany: jest.fn(),
        },
        usuario_Disciplina: {
            findFirst: jest.fn(),
        },
        monitoria: {
            create: jest.fn(),
            findUnique: jest.fn(),
            findFirst: jest.fn(),
        },
        participante_Monitoria: {
            findUnique: jest.fn(),
            findFirst: jest.fn(),
            count: jest.fn(),
            create: jest.fn(),
            update: jest.fn(),
            updateMany: jest.fn(),
        },
    };

    const cache = new CacheService();
    const service = new MonitoriaService(
        prisma as unknown as PrismaService,
        cache,
    );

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
        jest.useFakeTimers();
        jest.setSystemTime(new Date('2026-12-02T15:00:00.000Z'));
        jest.resetAllMocks();
        cache.limpar();

        prisma.$transaction.mockImplementation(async callback =>
            callback(transacao),
        );

        transacao.solicitacoes.findUnique.mockResolvedValue(solicitacaoPendente);
        transacao.solicitacoes.updateMany.mockResolvedValue({ count: 1 });
        transacao.usuario_Disciplina.findFirst.mockResolvedValue({ id: 3 });

        transacao.monitoria.create.mockResolvedValue({ id: 20 });
        transacao.monitoria.findFirst.mockResolvedValue(null);
        transacao.monitoria.findUnique.mockResolvedValue({
            id: 20,
            monitor_id: 11,
            status: statusMonitor.Marcada,
            data: new Date('2026-12-10T00:00:00.000Z'),
            horario_inicio: new Date('2026-01-01T14:00:00.000Z'),
            horario_fim: new Date('2026-01-01T15:00:00.000Z'),
        });
        transacao.participante_Monitoria.findUnique.mockResolvedValue(null);
        transacao.participante_Monitoria.findFirst.mockResolvedValue(null);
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

    afterEach(() => {
        jest.useRealTimers();
    });

    describe('criar', () => {
        it('rejeita agendamento para uma data passada', async () => {
            await expect(
                service.criar(dadosMonitoria({ data: '2026-12-01' }), 11),
            ).rejects.toBeInstanceOf(BadRequestException);

            expect(prisma.$transaction).not.toHaveBeenCalled();
        });

        it('rejeita solicitação inexistente', async () => {
            transacao.solicitacoes.findUnique.mockResolvedValue(null);

            await expect(service.criar(dadosMonitoria(), 11))
                .rejects.toBeInstanceOf(NotFoundException);

            expect(transacao.monitoria.create).not.toHaveBeenCalled();
        });

        it('rejeita solicitação que não está pendente', async () => {
            transacao.solicitacoes.findUnique.mockResolvedValue({
                ...solicitacaoPendente,
                status: statusSolicit.Aceita,
            });

            await expect(service.criar(dadosMonitoria(), 11))
                .rejects.toBeInstanceOf(BadRequestException);

            expect(transacao.usuario_Disciplina.findFirst).not.toHaveBeenCalled();
        });

        it('rejeita monitor sem vínculo ativo com a disciplina', async () => {
            transacao.usuario_Disciplina.findFirst.mockResolvedValue(null);

            await expect(service.criar(dadosMonitoria(), 11))
                .rejects.toBeInstanceOf(BadRequestException);

            expect(transacao.monitoria.create).not.toHaveBeenCalled();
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

        it('rejeita conflito de horário na agenda do monitor', async () => {
            transacao.monitoria.findFirst.mockResolvedValue({ id: 19 });

            await expect(service.criar(dadosMonitoria(), 11))
                .rejects.toBeInstanceOf(ConflictException);

            expect(transacao.monitoria.findFirst).toHaveBeenCalledWith(
                expect.objectContaining({
                    where: expect.objectContaining({
                        monitor_id: 11,
                        status: statusMonitor.Marcada,
                        horario_inicio: {
                            lt: new Date('2026-01-01T15:00:00.000Z'),
                        },
                        horario_fim: {
                            gt: new Date('2026-01-01T14:00:00.000Z'),
                        },
                    }),
                }),
            );
            expect(transacao.monitoria.create).not.toHaveBeenCalled();
        });

        it('rejeita conflito de horário na agenda do aluno solicitante', async () => {
            transacao.participante_Monitoria.findFirst.mockResolvedValue({
                monitoria_id: 19,
            });

            await expect(service.criar(dadosMonitoria(), 11))
                .rejects.toBeInstanceOf(ConflictException);

            expect(transacao.participante_Monitoria.findFirst).toHaveBeenCalledWith(
                expect.objectContaining({
                    where: expect.objectContaining({
                        aluno_id: solicitacaoPendente.aluno_id,
                        ativo: true,
                        monitoria: {
                            is: expect.objectContaining({
                                status: statusMonitor.Marcada,
                                horario_inicio: {
                                    lt: new Date('2026-01-01T15:00:00.000Z'),
                                },
                                horario_fim: {
                                    gt: new Date('2026-01-01T14:00:00.000Z'),
                                },
                            }),
                        },
                    }),
                }),
            );
            expect(transacao.monitoria.create).not.toHaveBeenCalled();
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
            expect(transacao.solicitacoes.updateMany).toHaveBeenCalledWith(
                expect.objectContaining({
                    where: { id: 5, status: statusSolicit.Pendente },
                    data: expect.objectContaining({ status: statusSolicit.Aceita }),
                }),
            );
            expect(prisma.$transaction).toHaveBeenCalledWith(
                expect.any(Function),
                { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
            );
        });

        it('invalida caches de monitorias e solicitações após agendar', async () => {
            const buscarCache = jest.fn().mockResolvedValue([]);

            await cache.obterOuCriar('monitorias:listar:Monitor:11', buscarCache);
            await cache.obterOuCriar('solicitacoes:listar:Monitor:11', buscarCache);

            await service.criar(dadosMonitoria(), 11);

            await cache.obterOuCriar('monitorias:listar:Monitor:11', buscarCache);
            await cache.obterOuCriar('solicitacoes:listar:Monitor:11', buscarCache);

            expect(buscarCache).toHaveBeenCalledTimes(4);
        });

        it('rejeita quando a solicitação já possui monitoria', async () => {
            transacao.monitoria.create.mockRejectedValue(
                new Prisma.PrismaClientKnownRequestError(
                    'Unique constraint failed',
                    { code: 'P2002', clientVersion: 'test' },
                ),
            );

            await expect(service.criar(dadosMonitoria(), 11))
                .rejects.toBeInstanceOf(ConflictException);

            expect(transacao.solicitacoes.updateMany).toHaveBeenCalled();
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


        it('reutiliza a listagem de monitorias armazenada no cache', async () => {
            const resultado = [{ id: 20 }];
            prisma.monitoria.findMany.mockResolvedValue(resultado);

            const primeiraConsulta = await service.listar(11, funcaoUsuario.Monitor);
            const segundaConsulta = await service.listar(11, funcaoUsuario.Monitor);

            expect(primeiraConsulta).toEqual(resultado);
            expect(segundaConsulta).toEqual(resultado);
            expect(prisma.monitoria.findMany).toHaveBeenCalledTimes(1);
        });

    it('invalida a listagem depois de concluir uma monitoria', async () => {
        prisma.monitoria.findMany
            .mockResolvedValueOnce([{ id: 20, status: statusMonitor.Marcada }])
            .mockResolvedValueOnce([{ id: 20, status: statusMonitor.Concluida }]);
        prisma.monitoria.findFirst.mockResolvedValue({
            id: 20,
            status: statusMonitor.Marcada,
        });
        prisma.monitoria.update.mockResolvedValue({
            id: 20,
            status: statusMonitor.Concluida,
        });

        await service.listar(11, funcaoUsuario.Monitor);
        await service.concluir(20, 11);
        const resultadoAtualizado = await service.listar(11, funcaoUsuario.Monitor);

        expect(resultadoAtualizado).toEqual([
            { id: 20, status: statusMonitor.Concluida },
        ]);
        expect(prisma.monitoria.findMany).toHaveBeenCalledTimes(2);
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

        it('rejeita inscrição se o aluno já tem monitoria nesse horário', async () => {
            transacao.participante_Monitoria.findFirst.mockResolvedValue({
                monitoria_id: 19,
            });

            await expect(service.entrarNaMonitoria(20, 12))
                .rejects.toBeInstanceOf(ConflictException);

            expect(transacao.participante_Monitoria.create).not.toHaveBeenCalled();
        });

        it('não reativa inscrição quando existe conflito de horário', async () => {
            transacao.participante_Monitoria.findUnique.mockResolvedValue({
                ativo: false,
            });
            transacao.participante_Monitoria.findFirst.mockResolvedValue({
                monitoria_id: 19,
            });

            await expect(service.entrarNaMonitoria(20, 12))
                .rejects.toBeInstanceOf(ConflictException);

            expect(transacao.participante_Monitoria.update).not.toHaveBeenCalled();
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