import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {
    constructor(private prisma: PrismaService) { }

    async getIndicadores() {

        const OFFSET_MS = -3 * 60 * 60 * 1000;
        const agoraLocal = new Date(Date.now() + OFFSET_MS);
        const inicioDiaLocal = new Date(
            agoraLocal.getFullYear(),
            agoraLocal.getMonth(),
            agoraLocal.getDate(),
        );
        const inicioDiaUtc = new Date(inicioDiaLocal.getTime() - OFFSET_MS);
        const fimDiaUtc = new Date(inicioDiaUtc.getTime() + 24 * 60 * 60 * 1000);

        const dezDiasAtras = new Date(inicioDiaUtc.getTime() - 9 * 24 * 60 * 60 * 1000);

        const [
            solicitacoesPendentes,
            monitoriasHoje,
            monitoresAtivos,
            atendimentosBrutos,
            ultimasSolicitacoes,
        ] = await Promise.all([
            this.prisma.solicitacoes.count({
                where: { status: 'Pendente' },
            }),


            this.prisma.monitoria.count({
                where: {
                    data: {
                        gte: inicioDiaUtc,
                        lt: fimDiaUtc,
                    },
                },
            }),


            this.prisma.usuario.count({
                where: {
                    funcao: 'Monitor',
                    ativo: true,
                },
            }),


            this.prisma.monitoria.findMany({
                where: {
                    status: 'Concluida',
                    data: { gte: dezDiasAtras, lt: fimDiaUtc },
                },
                select: { data: true },
            }),


            this.prisma.solicitacoes.findMany({
                take: 5,
                orderBy: { criado_em: 'desc' },
                select: {
                    id: true,
                    assunto: true,
                    status: true,
                    criado_em: true,
                    aluno: { select: { nome: true } },
                    disciplina: { select: { nome: true } },
                },
            }),
        ]);

        // Preenche o gráfico com os 10 dias (inclusive dias sem atendimento)
        const dias = Array.from({ length: 10 }, (_, i) => {
            const d = new Date(dezDiasAtras);
            d.setDate(d.getDate() + i);
            return d.toISOString().slice(0, 10);
        });

        const contagem = new Map<string, number>(dias.map((d) => [d, 0]));
        for (const m of atendimentosBrutos) {
            const chave = m.data.toISOString().slice(0, 10);
            if (contagem.has(chave)) {
                contagem.set(chave, (contagem.get(chave) ?? 0) + 1);
            }
        }

        return {
            solicitacoesPendentes,
            monitoriasHoje,
            monitoresAtivos,
            atendimentosPorDia: Array.from(contagem.entries()).map(([data, total]) => ({
                data,
                total,
            })),
            ultimasSolicitacoes: ultimasSolicitacoes.map((s) => ({
                id: s.id,
                assunto: s.assunto,
                status: s.status,
                criado_em: s.criado_em,
                aluno: s.aluno,
                disciplina: s.disciplina,
            })),
        };
    }
}