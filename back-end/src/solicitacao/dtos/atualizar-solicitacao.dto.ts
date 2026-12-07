import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsString, IsMilitaryTime, IsDateString, IsOptional, MaxLength, IsEnum } from 'class-validator';
import { modalidadePref, statusSolicit } from 'src/generated/prisma/enums';

export class AtualizarSolicitacaoDto {
    @ApiPropertyOptional({ example: 'Dúvidas sobre normalização', maxLength: 100 })
    @IsString()
    @IsOptional()
    @MaxLength(100)
    assunto?: string;

    @ApiPropertyOptional({ example: 'Preciso de ajuda com a terceira forma normal.', maxLength: 500 })
    @IsString()
    @IsOptional()
    @MaxLength(500)
    descricao?: string

    @ApiPropertyOptional({ example: '2026-12-15', format: 'date' })
    @IsDateString()
    @IsOptional()
    @MaxLength(10)
    data_preferida?: string

    @ApiPropertyOptional({ example: '14:30', pattern: '^([01]\d|2[0-3]):[0-5]\d$' })
    @IsString()
    @IsOptional()
    @IsMilitaryTime()
    horario_preferido?: string

    @ApiPropertyOptional({ enum: modalidadePref, example: 'Presencial' })
    @IsEnum(modalidadePref)
    @IsOptional()
    modalidade_preferida?: modalidadePref

    @ApiPropertyOptional({ example: 'Laboratório 02', maxLength: 100 })
    @IsString()
    @IsOptional()
    @MaxLength(100)
    local_preferido?: string

    @ApiPropertyOptional({ enum: statusSolicit, example: 'Pendente' })
    @IsEnum(statusSolicit)
    @IsOptional()
    @Transform(({ value }) => value || 'Pendente')
    status?: statusSolicit = 'Pendente'
}
