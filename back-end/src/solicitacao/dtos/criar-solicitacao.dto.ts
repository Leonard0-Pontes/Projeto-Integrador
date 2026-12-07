import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsMilitaryTime, IsDateString, IsNotEmpty, IsOptional, MaxLength, IsEnum, IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { modalidadePref } from 'src/generated/prisma/enums';

export class CriarSolicitacaoDto {
    @ApiProperty({ example: 2, minimum: 1, description: 'Disciplina relacionada à solicitação.' })
    @Type(() => Number)
    @IsInt()
    @Min(1)
    disciplina_id!: number;

    @ApiProperty({ example: 'Dúvidas sobre normalização', maxLength: 100 })
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    assunto!: string;

    @ApiPropertyOptional({ example: 'Preciso de ajuda com a terceira forma normal.', maxLength: 500 })
    @IsString()
    @IsOptional()
    @MaxLength(500)
    descricao?: string

    @ApiProperty({ example: '2026-12-15', format: 'date' })
    @IsDateString()
    @IsNotEmpty()
    @MaxLength(10)
    data_preferida!: string

    @ApiProperty({ example: '14:30', pattern: '^([01]\d|2[0-3]):[0-5]\d$' })
    @IsString()
    @IsNotEmpty()
    @IsMilitaryTime()
    horario_preferido!: string

    @ApiProperty({ enum: modalidadePref, example: 'Presencial' })
    @IsEnum(modalidadePref)
    @IsNotEmpty()
    modalidade_preferida!: modalidadePref

    @ApiPropertyOptional({ example: 'Laboratório 02', maxLength: 100 })
    @IsString()
    @IsOptional()
    @MaxLength(100)
    local_preferido?: string
}
