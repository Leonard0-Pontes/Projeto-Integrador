import { DisciplinaService } from './disciplina.service';
import { CriarDisciplinaDto } from './dtos/criar-disciplina.dto';
export declare class DisciplinaController {
    private readonly disciplinaService;
    constructor(disciplinaService: DisciplinaService);
    listar(): Promise<{
        id: number;
        nome: string;
        codigo: string;
    }[]>;
    criar(body: CriarDisciplinaDto): Promise<{
        id: number;
        criado_em: Date;
        atualizado_em: Date;
        ativo: boolean;
        nome: string;
        codigo: string;
    }>;
}
