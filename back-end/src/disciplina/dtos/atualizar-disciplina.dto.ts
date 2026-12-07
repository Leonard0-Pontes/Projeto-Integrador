import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, MaxLength } from 'class-validator';

export class AtualizarDisciplinaDto {
    @ApiPropertyOptional({ example: 'Banco de Dados', maxLength: 100 })
    @IsString()
    @IsOptional()
    @MaxLength(100)
    nome?: string

    @ApiPropertyOptional({ example: 'BDI', maxLength: 50 })
    @IsString()
    @IsOptional()
    @MaxLength(50)
    codigo?: string
}
