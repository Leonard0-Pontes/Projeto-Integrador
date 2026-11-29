import { PrismaService } from "../prisma/prisma.service";
import { CriarDisciplinaDto } from './dtos/criar-disciplina.dto';
export declare class DisciplinaService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    criar(dados: CriarDisciplinaDto): Promise<{
        id: number;
        criado_em: Date;
        atualizado_em: Date;
        ativo: boolean;
        nome: string;
        codigo: string;
    }>;
    listar(): Promise<{
        id: number;
        nome: string;
        codigo: string;
    }[]>;
}
