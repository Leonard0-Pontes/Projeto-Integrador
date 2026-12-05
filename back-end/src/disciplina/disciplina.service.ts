import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CriarDisciplinaDto } from './dtos/criar-disciplina.dto';
import { Prisma } from 'src/generated/prisma/client';

@Injectable()
export class DisciplinaService {
    constructor(private readonly prisma: PrismaService) { }
    async criar(dados: CriarDisciplinaDto) {
        const agora = new Date();
        return this.prisma.disciplinas.create({
            data: {
                nome: dados.nome,
                codigo: dados.codigo,
                criado_em: agora,
                atualizado_em: agora,
            },
            select: {
                id: true,
                nome: true,
                codigo: true,
                ativo: true,
                criado_em: true,
                atualizado_em: true,
            },
        });
    }

    async listar() {
        return this.prisma.disciplinas.findMany({
            where: { ativo: true },
            orderBy: { id: 'asc' },
            select: {
                id: true,
                nome: true,
                codigo: true,
            },
        });
    }

    async listarTodas() {
        return this.prisma.disciplinas.findMany({
            orderBy: { id: 'asc' },
            select: {
                id: true,
                nome: true,
                ativo: true,
            },
        });
    }

    async desativar(id: number) {
        try {
            return await this.prisma.disciplinas.update({
                where: { id },
                data: {
                    ativo: false,
                    atualizado_em: new Date(),
                },
                select: {
                    id: true,
                    nome: true,
                    ativo: true,
                    atualizado_em: true,
                },
            });
        } catch (error) {
            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2025'
            ) {
                throw new NotFoundException('Disciplina não encontrada.');
            }
            throw error;
        }
    }
}
