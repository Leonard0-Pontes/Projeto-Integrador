import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsString, IsMilitaryTime, IsNotEmpty, IsOptional, MaxLength, IsUrl, IsInt, Min, IsDateString } from 'class-validator';
import { Type } from 'class-transformer';
import { modalidadePref } from 'src/generated/prisma/enums';

export class CriarMonitoriaDto {
    @ApiProperty({ example: 8, minimum: 1, description: 'Solicitação que será atendida pela monitoria.' })
    @Type(() => Number)
    @IsInt()
    @Min(1)
    solicitacao_id!: number;

    @ApiProperty({ example: '2026-12-15', format: 'date' })
    @IsDateString()
    @IsNotEmpty()
    @MaxLength(10)
    data!: string

    @ApiProperty({ example: '14:00', pattern: '^([01]\d|2[0-3]):[0-5]\d$' })
    @IsString()
    @IsNotEmpty()
    @IsMilitaryTime()
    horario_inicio!: string;

    @ApiProperty({ example: '15:00', pattern: '^([01]\d|2[0-3]):[0-5]\d$' })
    @IsString()
    @IsNotEmpty()
    @IsMilitaryTime()
    horario_fim!: string;

    @ApiProperty({ enum: [modalidadePref.Presencial, modalidadePref.Online], example: 'Presencial' })
    @IsIn([modalidadePref.Presencial, modalidadePref.Online])
    @IsNotEmpty()
    modalidade!: modalidadePref;

    @ApiPropertyOptional({ example: 'Laboratório 02', maxLength: 250 })
    @IsString()
    @IsOptional()
    @MaxLength(250)
    local?: string;

    @ApiPropertyOptional({ example: 'https://meet.google.com/abc-defg-hij', format: 'url' })
    @IsUrl()
    @IsOptional()
    link?: string;
}
